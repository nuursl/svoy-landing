"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Eye, EyeOff, Plus, Trash2, Upload } from "lucide-react";
import { formatKzt } from "@/lib/site-config";

interface Category {
  id: string;
  name: string;
  sortOrder: number;
}

interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  imageUrl: string;
  available: boolean;
  sortOrder: number;
}

export default function CabinetMenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newCatName, setNewCatName] = useState("");
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [weight, setWeight] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/menu-burger.jpg");
  const [modGroupName, setModGroupName] = useState("");
  const [modOptionsRaw, setModOptionsRaw] = useState("");
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/cabinet/menu-items");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Не удалось загрузить меню");
      setCategories(json.categories || []);
      setItems(json.items || []);
      if (!categoryId && json.categories?.[0]) {
        setCategoryId(json.categories[0].id);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setError(null);
    const res = await fetch("/api/cabinet/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newCatName.trim(), sortOrder: categories.length }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Не удалось создать категорию");
      return;
    }
    setCategories((prev) => [...prev, json.category]);
    if (!categoryId) setCategoryId(json.category.id);
    setNewCatName("");
  };

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Ошибка загрузки фото");
        return;
      }
      setImageUrl(json.url);
    } finally {
      setUploading(false);
    }
  };

  const addItem = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!categoryId) {
      setError("Сначала создайте категорию.");
      return;
    }

    const modifierGroups =
      modGroupName.trim() && modOptionsRaw.trim()
        ? [
            {
              name: modGroupName.trim(),
              required: false,
              multiSelect: true,
              modifiers: modOptionsRaw
                .split(",")
                .map((part) => part.trim())
                .filter(Boolean)
                .map((part) => {
                  const [label, delta] = part.split(":");
                  return {
                    name: label.trim(),
                    priceDelta: Math.max(0, Number(delta) || 0),
                  };
                }),
            },
          ]
        : undefined;

    const res = await fetch("/api/cabinet/menu-items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categoryId,
        name: name.trim(),
        description: description.trim(),
        price: Number(price) || 0,
        weight: weight.trim(),
        imageUrl: imageUrl.trim() || "/images/menu-burger.jpg",
        sortOrder: items.length,
        modifierGroups,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Не удалось добавить блюдо");
      return;
    }
    setItems((prev) => [...prev, json.item]);
    setName("");
    setPrice("");
    setWeight("");
    setDescription("");
    setModGroupName("");
    setModOptionsRaw("");
  };

  const toggleAvailable = async (item: MenuItem) => {
    const res = await fetch(`/api/cabinet/menu-items/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ available: !item.available }),
    });
    if (res.ok) {
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, available: !i.available } : i))
      );
    }
  };

  const deleteItem = async (id: string) => {
    const res = await fetch(`/api/cabinet/menu-items/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-[26px] font-black text-ink sm:text-[32px]">
        Меню и стоп-лист
      </h1>

      {error && (
        <p role="alert" className="rounded-[14px] border border-tomato/40 bg-tomato/10 p-3.5 text-[14px] font-medium text-tomato-text">
          {error}
        </p>
      )}

      {/* Категории */}
      <section className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
        <h2 className="font-display text-[17px] font-bold text-ink">Категории</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span
              key={c.id}
              className="rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 text-[13.5px] font-semibold text-ink"
            >
              {c.name}
            </span>
          ))}
        </div>
        <form onSubmit={addCategory} className="mt-4 flex flex-wrap gap-2">
          <input
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="Новая категория (например, Донеры)"
            className="h-11 min-w-[220px] flex-1 rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
          />
          <button
            type="submit"
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-ink px-5 text-[14px] font-semibold text-cream hover:bg-ink-soft"
          >
            <Plus className="h-4 w-4" />
            Добавить
          </button>
        </form>
      </section>

      {/* Форма нового блюда */}
      <section className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
        <h2 className="font-display text-[17px] font-bold text-ink">Новое блюдо</h2>
        <form onSubmit={addItem} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Название блюда *"
            className="h-11 rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
          />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="h-11 rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            required
            type="number"
            min={0}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Цена в ₸ *"
            className="h-11 rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
          />
          <input
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Вес / объём (например, 350 г)"
            className="h-11 rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Короткое описание"
            rows={2}
            className="rounded-[12px] border border-ink/15 bg-cream/60 p-3.5 text-[15px] sm:col-span-2"
          />

          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="/images/menu-burger.jpg"
              className="h-11 min-w-[200px] flex-1 rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[14px]"
            />
            <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-ink/20 bg-paper px-4 text-[13.5px] font-semibold text-ink hover:bg-mustard">
              <Upload className="h-4 w-4" />
              {uploading ? "Загружаем..." : "Загрузить фото"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleUpload}
                className="hidden"
              />
            </label>
          </div>

          <input
            value={modGroupName}
            onChange={(e) => setModGroupName(e.target.value)}
            placeholder="Группа добавок (необяз., напр. Соус)"
            className="h-11 rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[14px]"
          />
          <input
            value={modOptionsRaw}
            onChange={(e) => setModOptionsRaw(e.target.value)}
            placeholder="Варианты: Сырный:200, Острый:150"
            className="h-11 rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[14px]"
          />

          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-tomato px-6 text-[15px] font-bold text-ink hover:bg-[#ff5e40] sm:col-span-2 sm:w-fit"
          >
            <Plus className="h-4.5 w-4.5" />
            Сохранить блюдо
          </button>
        </form>
      </section>

      {/* Список блюд */}
      <section className="space-y-3">
        {loading ? (
          <div className="h-32 animate-pulse rounded-[22px] bg-paper" />
        ) : items.length === 0 ? (
          <div className="rounded-[22px] border border-dashed border-ink/20 bg-paper/40 p-8 text-center text-ink-muted">
            Меню пока пустое — добавьте первое блюдо выше, и оно сразу появится на витрине.
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className={`flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-ink/12 bg-white p-4 ${
                !item.available ? "opacity-65" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-16 w-16 shrink-0 rounded-[14px] object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-[16px] font-bold text-ink">
                    {item.name}
                  </p>
                  <p className="text-[13.5px] text-ink-muted">
                    {formatKzt(item.price)}
                    {item.weight ? ` · ${item.weight}` : ""}
                    {!item.available ? " · в стоп-листе" : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleAvailable(item)}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold ${
                    item.available
                      ? "border-ink/15 bg-paper text-ink hover:bg-mustard"
                      : "border-tomato bg-tomato/20 text-tomato-text"
                  }`}
                >
                  {item.available ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> В стоп
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Вернуть
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  aria-label={`Удалить ${item.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink-muted hover:border-tomato hover:text-tomato-text"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

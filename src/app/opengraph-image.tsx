import { ImageResponse } from "next/og";

export const alt = "СВОЙ — свой канал заказов для фастфуда в Казахстане";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F2E8",
          color: "#141414",
          padding: "64px 72px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -60,
            top: -60,
            width: 340,
            height: 340,
            borderRadius: "9999px",
            backgroundColor: "#FFC93C",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              backgroundColor: "#FF4B2B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontWeight: 900,
              color: "#141414",
            }}
          >
            С
          </div>
          <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: -2 }}>
            СВОЙ
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 920 }}>
          <div
            style={{
              display: "flex",
              fontSize: 66,
              lineHeight: 1.03,
              fontWeight: 900,
              letterSpacing: -3,
            }}
          >
            Ваши заказы. Ваши гости. Ваша прибыль.
          </div>
          <div style={{ fontSize: 28, color: "#5A534A", lineHeight: 1.4 }}>
            Сайт-меню, WhatsApp и админка без комиссии 25–35%. Запуск за 48 часов.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(20,20,20,0.14)",
            paddingTop: 28,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          <div style={{ display: "flex", gap: 24 }}>
            <span
              style={{
                backgroundColor: "#FF4B2B",
                padding: "8px 20px",
                borderRadius: 999,
                color: "#141414",
              }}
            >
              0% комиссии
            </span>
            <span style={{ padding: "8px 0" }}>14 дней бесплатно</span>
          </div>
          <div style={{ color: "#141414" }}>+7 778 597 03 37 · @svoy_kazakhstan</div>
        </div>
      </div>
    ),
    { ...size }
  );
}

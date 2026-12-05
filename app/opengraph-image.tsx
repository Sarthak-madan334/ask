import { ImageResponse } from "next/og";
export const alt = "A little pink invitation sealed with a heart";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: "#f3cedc", alignItems: "center", justifyContent: "center", padding: 70 }}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", background: "#fff9ed", border: "4px solid #b75a7d", borderRadius: 24, padding: "45px 100px", boxShadow: "12px 14px 0 #d699b3", color: "#9f3d63" }}><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9f3d63" strokeWidth="2" style={{ marginBottom: 12 }}><path d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.7 4.5 7.2 4.5c2 0 3.7 1.1 4.8 2.7 1.1-1.6 2.8-2.7 4.8-2.7 3.5 0 5.6 3.5 4.4 6.8-1.7 4.5-9.2 9.2-9.2 9.2z"/></svg><span style={{ fontSize: 21, letterSpacing: 5, marginBottom: 25 }}>A SPECIAL DELIVERY</span><span style={{ fontSize: 60, fontWeight: 800 }}>a little something</span><span style={{ fontSize: 60, fontWeight: 800 }}>for you.</span><span style={{ fontSize: 22, marginTop: 26 }}>open with a smile</span></div></div>, { ...size });
}

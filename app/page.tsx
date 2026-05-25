// src/app/page.js
"use client"; // 告訴 Next.js 這是一個可以讓使用者互動的頁面

export default function Home() {
  return (
    <main>
      {/* 頂部儀表板 */}
      <div className="top-dashboard">
        <div className="dash-row" style={{ paddingRight: '30px' }}>
          <div><span className="dash-label">我的恐龍有：</span><span>0</span> 隻</div>
          <div><span className="dash-label">總市值：</span><span className="dash-main-value">0</span></div>
          <div><span className="dash-label">買的恐龍總共花了：</span><span>0</span></div>
        </div>
        <div className="dash-row" style={{ marginTop: '2px', justifyContent: 'space-around' }}>
          <div><span className="dash-label">恐龍幫我賺了：</span><span className="dash-main-value">0</span></div>
          <div><span className="dash-label">總報酬率：</span><span className="dash-main-value">0%</span></div>
        </div>
      </div>

      {/* 恐龍背景區塊 */}
      <div id="world">
        <div id="pen">
          {/* 未來我們從資料庫撈到資料後，會在這裡用程式產生一隻隻的恐龍 */}
        </div>
      </div>

      {/* 底部導覽列 */}
      <div className="bottom-nav">
        <button className="nav-btn btn-buy">🏠 買入恐龍</button>
        <button className="nav-btn btn-feed">🍗 餵食加碼</button>
        <button className="nav-btn btn-sell">📦 售出恐龍</button>
        <button className="nav-btn btn-history">📜 紀錄</button>
      </div>
    </main>
  );
}
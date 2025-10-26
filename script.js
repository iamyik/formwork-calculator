// 等待 HTML 內容完全載入後才執行
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. 獲取所有需要操作的 HTML 元素 ---
    const componentTypeSelect = document.getElementById('componentType');
    const calculateBtn = document.getElementById('calculateBtn');
    const inputGroups = document.querySelectorAll('.input-group'); // 獲取所有輸入框群組

    // 獲取結果顯示的 span
    const totalAreaSpan = document.getElementById('totalArea');
    const materialTotalSpan = document.getElementById('materialTotal');
    const laborTotalSpan = document.getElementById('laborTotal');
    const grandTotalSpan = document.getElementById('grandTotal');

    // --- 2. 監聽下拉選單的變更 (切換輸入介面) ---
    componentTypeSelect.addEventListener('change', () => {
        // (1) 先隱藏所有輸入框群組
        inputGroups.forEach(group => {
            group.classList.remove('active');
        });

        // (2) 獲取當前選中的值 (例如 "wall", "column-rect")
        const selectedValue = componentTypeSelect.value;
        
        // (3) 找到對應的輸入框群組 (例如 "wall-inputs", "column-rect-inputs")
        const activeGroup = document.getElementById(selectedValue + '-inputs');
        
        // (4) 如果找到了，就顯示它
        if (activeGroup) {
            activeGroup.classList.add('active');
        }
    });

    // --- 3. 監聽計算按鈕的點擊 (執行計算) ---
    calculateBtn.addEventListener('click', () => {
        let area = 0.0;
        const componentType = componentTypeSelect.value;

        // 從成本區獲取單價
        // 使用 parseFloat 將文字轉為數字，|| 0 是為了防止輸入為空值 (NaN)
        const materialCost = parseFloat(document.getElementById('materialCost').value) || 0;
        const laborCost = parseFloat(document.getElementById('laborCost').value) || 0;

        // --- 根據不同的元件類型執行不同的計算 ---
        switch (componentType) {
            case 'wall':
                const wallLength = parseFloat(document.getElementById('wallLength').value) || 0;
                const wallHeight = parseFloat(document.getElementById('wallHeight').value) || 0;
                // 牆面積 = 長 * 高 * 2 (兩側)
                area = wallLength * wallHeight * 2;
                break;

            case 'column-rect':
                const colRectWidth = parseFloat(document.getElementById('colRectWidth').value) || 0;
                const colRectDepth = parseFloat(document.getElementById('colRectDepth').value) || 0;
                const colRectHeight = parseFloat(document.getElementById('colRectHeight').value) || 0;
                // 矩形柱面積 = (寬 + 深) * 2 * 高
                area = (colRectWidth + colRectDepth) * 2 * colRectHeight;
                break;

            case 'column-round':
                const colRoundDiameter = parseFloat(document.getElementById('colRoundDiameter').value) || 0;
                const colRoundHeight = parseFloat(document.getElementById('colRoundHeight').value) || 0;
                // 圓形柱面積 = 直徑 * PI * 高
                area = colRoundDiameter * Math.PI * colRoundHeight;
                break;

            case 'slab-edge':
                const slabLength = parseFloat(document.getElementById('slabLength').value) || 0;
                const slabWidth = parseFloat(document.getElementById('slabWidth').value) || 0;
                const slabThickness = parseFloat(document.getElementById('slabThickness').value) || 0;
                // 版邊緣面積 = (長 + 寬) * 2 * 厚
                area = (slabLength + slabWidth) * 2 * slabThickness;
                break;

            case 'beam':
                const beamWidth = parseFloat(document.getElementById('beamWidth').value) || 0;
                const beamDepth = parseFloat(document.getElementById('beamDepth').value) || 0;
                const beamLength = parseFloat(document.getElementById('beamLength').value) || 0;
                // 梁面積 = (梁寬 + 2 * 梁深) * 梁長 (計算底面 + 兩側面)
                area = (beamWidth + 2 * beamDepth) * beamLength;
                break;
        }

        // --- 4. 計算成本 ---
        const materialTotal = area * materialCost;
        const laborTotal = area * laborCost;
        const grandTotal = materialTotal + laborTotal;

        // --- 5. 將結果顯示在頁面上 ---
        // toFixed(2) 將數字四捨五入到小數點後兩位
        totalAreaSpan.textContent = area.toFixed(2);
        // toLocaleString() 讓數字加上千分位 (例如 1,000)
        materialTotalSpan.textContent = materialTotal.toLocaleString('en-US', { maximumFractionDigits: 0 });
        laborTotalSpan.textContent = laborTotal.toLocaleString('en-US', { maximumFractionDigits: 0 });
        grandTotalSpan.textContent = grandTotal.toLocaleString('en-US', { maximumFractionDigits: 0 });
    });

    // 預先觸發一次 'change' 事件，以確保頁面載入時顯示正確的輸入框 (牆)
    componentTypeSelect.dispatchEvent(new Event('change'));
});
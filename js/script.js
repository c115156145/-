// 景點資料
const spots = [
    {
        name: "駁二藝術特區",
        type: "文化",
        image: "images/駁二.jpg",
        description: "由舊倉庫改造的藝術園區，有展覽、文創商店與大型藝術裝置。",
        keywords: "藝術 展覽 文創"
    },
    {
        name: "大港橋",
        type: "海景",
        image: "images/大港橋.jpg",
        description: "欣賞高雄港灣景色與特色橋梁，是熱門的拍照景點。",
        keywords: "港口 橋 海景"
    },
    {
        name: "旗津老街",
        type: "海景",
        image: "images/旗津老街海景.webp",
        description: "搭渡輪來到旗津，品嚐海鮮與在地小吃，感受島嶼生活。",
        keywords: "渡輪 海鮮 小吃"
    },
    {
        name: "西子灣",
        type: "海景",
        image: "images/西子灣.jpg",
        description: "以夕陽和海岸景色聞名，適合散步與欣賞日落。",
        keywords: "夕陽 海邊 日落"
    },
    {
        name: "蓮池潭",
        type: "文化",
        image: "images/蓮池潭.jpg",
        description: "湖畔有傳統建築與龍虎塔等特色景點，充滿文化氣息。",
        keywords: "湖 龍虎塔 文化"
    },
    {
        name: "美麗島站",
        type: "文化",
        image: "images/美麗島.jpg",
        description: "光之穹頂使用彩色玻璃打造，是高雄著名的公共藝術。",
        keywords: "捷運 光之穹頂 藝術"
    },
    {
        name: "中央公園",
        type: "城市",
        image: "images/中央公園.jpg",
        description: "位於市中心的綠色空間，適合散步與休息。",
        keywords: "公園 綠地"
    },
    {
        name: "壽山觀景台",
        type: "城市",
        image: "images/壽山觀景台.jpg",
        description: "從高處欣賞高雄市區與港灣夜景。",
        keywords: "夜景 觀景台 城市"
    }
];

const spotGrid = document.getElementById("spotGrid");
const search = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filters button");

let currentType = "全部";

// 顯示景點卡片
function showSpots() {
    const keyword = search.value.trim().toLowerCase();

    const filteredSpots = spots.filter(spot => {
        const typeMatch = currentType === "全部" || spot.type === currentType;
        const text = (spot.name + spot.description + spot.keywords).toLowerCase();
        const searchMatch = text.includes(keyword);

        return typeMatch && searchMatch;
    });

    spotGrid.innerHTML = "";

    filteredSpots.forEach(spot => {
        const card = document.createElement("article");
        card.className = "spot-card fade-in";

        card.innerHTML = `
            <img src="${spot.image}" alt="${spot.name}" loading="lazy">
            <div class="spot-info">
                <h3>${spot.name}</h3>
                <p>${spot.description}</p>
                <span style="color:#087e8b">查看詳細介紹 ↗</span>
            </div>
        `;

        card.addEventListener("click", () => {
            openModal(spot);
        });

        spotGrid.appendChild(card);
    });

    if (filteredSpots.length === 0) {
        spotGrid.innerHTML = "<p>找不到符合條件的景點。</p>";
    }

    observeFadeIn();
}

// 搜尋景點
search.addEventListener("input", showSpots);

// 分類篩選
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentType = button.dataset.type;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        showSpots();
    });
});

// 景點詳細介紹視窗
const modal = document.getElementById("spotModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

function openModal(spot) {
    modalImage.src = spot.image;
    modalImage.alt = spot.name;
    modalTitle.textContent = spot.name;
    modalDesc.textContent = spot.description;

    modal.showModal();
}

document.getElementById("closeModal").addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.close();
    }
});

// 手機選單
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

// 行程按鈕自動選擇表單路線
document.querySelectorAll(".choose-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById("route").value = button.dataset.route;

        document.getElementById("planner").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// 旅遊規劃表單
const plannerForm = document.getElementById("plannerForm");
const result = document.getElementById("result");

plannerForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const route = document.getElementById("route").value;
    const people = document.getElementById("people").value;
    const message = document.getElementById("message").value.trim();

    const interests = document.querySelectorAll(
        'input[name="interest"]:checked'
    );

    const interestList = Array.from(interests)
        .map(item => item.value)
        .join("、");

    result.innerHTML = `
        <h3>你的旅遊規劃</h3>
        <p>旅客姓名：${name}</p>
        <p>旅遊日期：${date}</p>
        <p>選擇行程：${route}</p>
        <p>旅遊人數：${people}</p>
        <p>旅遊特色：${interestList || "未選擇"}</p>
        <p>其他需求：${message || "無"}</p>
        <p>祝你有一趟愉快的高雄旅行！</p>
    `;
});

// 滾動淡入效果
function observeFadeIn() {
    const elements = document.querySelectorAll(".fade-in");

    if (!("IntersectionObserver" in window)) {
        elements.forEach(element => element.classList.add("show"));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    });

    elements.forEach(element => observer.observe(element));
}

// 回到頂部
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 初始顯示景點
showSpots();

console.log("港都漫遊網站載入完成！");
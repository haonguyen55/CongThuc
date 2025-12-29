    // 1. DỮ LIỆU MÓN ĂN (Bạn có thể thêm bớt ở đây)
    const recipes = [
    {
        name: "Bò Lúc Lắc",
    ingredients: "200g Bò, 1 muỗng dầu hào, 1/2 muỗng đường, tỏi băm.",
    steps: "1. Ướp bò 15p. 2. Áp chảo lửa lớn. 3. Thêm hành tây, ớt chuông."
        },
    {
        name: "Cơm Chiên Dương Châu",
    ingredients: "1 bát cơm nguội, lạp xưởng, đậu hà lan, trứng.",
    steps: "1. Chiên lạp xưởng trước. 2. Cho trứng vào đảo cùng cơm. 3. Nêm hạt nêm."
        },
    {
        name: "Mì Ý Carbonara",
    ingredients: "Mì Ý, 2 lòng đỏ trứng, phô mai Parmesan, ba rọi xông khói.",
    steps: "1. Luộc mì. 2. Trộn trứng với phô mai. 3. Đảo mì với thịt rồi tắt bếp mới đổ trứng vào."
        }
    ];

    const listContainer = document.getElementById('recipeList');

    // 2. HIỂN THỊ DANH SÁCH
    function displayRecipes(data) {
        listContainer.innerHTML = '';
        data.forEach(item => {
            const card = document.createElement('div');
    card.className = 'recipe-card';
            card.onclick = () => card.classList.toggle('active');
    card.innerHTML = `
    <div class="recipe-name">${item.name}</div>
    <div class="recipe-details">
        <strong>Nguyên liệu:</strong> <span class="ingredient">${item.ingredients}</span><br><br>
            <strong>Các bước:</strong> <span class="step">${item.steps}</span>
        </div>
            `;
            listContainer.appendChild(card);
        });
    }

            // 3. HÀM TÌM KIẾM
            function filterRecipes() {
        const query = document.getElementById('searchBar').value.toLowerCase();
        const filtered = recipes.filter(r => r.name.toLowerCase().includes(query));
            displayRecipes(filtered);
    }

            // Khởi tạo ban đầu
            displayRecipes(recipes);

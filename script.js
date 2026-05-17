// بيانات الألعاب الأساسية
let games = [
    {
        id: 1,
        name: "Cyberpunk 2077",
        image: "https://picsum.photos/id/1/400/300",
        price: 199,
        discount: 30
    },
    {
        id: 2,
        name: "FIFA 24",
        image: "https://picsum.photos/id/2/400/300",
        price: 249,
        discount: 50
    },
    {
        id: 3,
        name: "Call of Duty",
        image: "https://picsum.photos/id/3/400/300",
        price: 299,
        discount: 25
    },
    {
        id: 4,
        name: "GTA V",
        image: "https://picsum.photos/id/4/400/300",
        price: 159,
        discount: 40
    },
    {
        id: 5,
        name: "God of War",
        image: "https://picsum.photos/id/5/400/300",
        price: 349,
        discount: 20
    },
    {
        id: 6,
        name: "Red Dead Redemption 2",
        image: "https://picsum.photos/id/6/400/300",
        price: 299,
        discount: 35
    }
];

// ألعاب إضافية للتحميل (إضافات مستمرة)
let moreGames = [
    {
        id: 7,
        name: "Spider-Man: Miles Morales",
        image: "https://picsum.photos/id/7/400/300",
        price: 279,
        discount: 30
    },
    {
        id: 8,
        name: "Horizon Forbidden West",
        image: "https://picsum.photos/id/8/400/300",
        price: 329,
        discount: 25
    },
    {
        id: 9,
        name: "Elden Ring",
        image: "https://picsum.photos/id/9/400/300",
        price: 399,
        discount: 15
    },
    {
        id: 10,
        name: "The Last of Us Part II",
        image: "https://picsum.photos/id/10/400/300",
        price: 279,
        discount: 45
    },
    {
        id: 11,
        name: "Demon's Souls",
        image: "https://picsum.photos/id/11/400/300",
        price: 349,
        discount: 30
    },
    {
        id: 12,
        name: "Returnal",
        image: "https://picsum.photos/id/12/400/300",
        price: 299,
        discount: 40
    }
];

let nextId = 13;

// عرض الألعاب في الشبكة
function renderGames() {
    const gamesGrid = document.getElementById('gamesGrid');
    if (!gamesGrid) return;

    if (games.length === 0) {
        gamesGrid.innerHTML = '<div class="no-games">لا توجد ألعاب حالياً. أضف أول لعبة!</div>';
        return;
    }

    gamesGrid.innerHTML = games.map(game => {
        const discountedPrice = game.price * (1 - game.discount / 100);
        return `
            <div class="game-card" data-id="${game.id}">
                <img src="${game.image}" alt="${game.name}" class="game-image" loading="lazy">
                <div class="game-info">
                    <h3>${game.name}</h3>
                    <div class="game-price">
                        <div>
                            <span class="price-original">$${game.price}</span>
                            <span class="price-discount">$${discountedPrice.toFixed(2)}</span>
                        </div>
                        <span class="discount-badge">-${game.discount}%</span>
                    </div>
                    <button class="game-btn" onclick="buyGame(${game.id})">
                        <i class="fas fa-shopping-cart"></i> شراء الآن
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// عرض العروض المميزة (أعلى خصم)
function renderOffers() {
    const offersGrid = document.getElementById('offersGrid');
    if (!offersGrid) return;

    const topOffers = [...games]
        .sort((a, b) => b.discount - a.discount)
        .slice(0, 3);

    if (topOffers.length === 0) {
        offersGrid.innerHTML = '<div class="no-offers">لا توجد عروض حالياً</div>';
        return;
    }

    offersGrid.innerHTML = topOffers.map(game => {
        const discountedPrice = game.price * (1 - game.discount / 100);
        return `
            <div class="offer-card">
                <div class="offer-badge">🔥 خصم ${game.discount}%</div>
                <img src="${game.image}" alt="${game.name}" class="offer-image" loading="lazy">
                <div class="offer-content">
                    <h3>${game.name}</h3>
                    <div class="offer-price">
                        <span class="old-price">$${game.price}</span>
                        <span class="new-price">$${discountedPrice.toFixed(2)}</span>
                        <span class="discount-tag">وفر $${(game.price - discountedPrice).toFixed(2)}</span>
                    </div>
                    <button class="game-btn" onclick="buyGame(${game.id})">
                        <i class="fas fa-gift"></i> احصل على العرض
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// تحميل المزيد من الألعاب
function loadMoreGames() {
    if (moreGames.length === 0) {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            loadMoreBtn.disabled = true;
            loadMoreBtn.innerHTML = '<i class="fas fa-check"></i> تم تحميل جميع الألعاب';
            loadMoreBtn.style.opacity = '0.6';
        }
        showMessage('لا توجد ألعاب إضافية للتحميل حالياً', 'info');
        return;
    }

    const gamesToAdd = moreGames.splice(0, 3);
    games.push(...gamesToAdd);
    renderGames();
    renderOffers();
    showMessage(`تم إضافة ${gamesToAdd.length} ألعاب جديدة بنجاح!`, 'success');
}

// إضافة لعبة جديدة
function addNewGame(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('gameName');
    const imageInput = document.getElementById('gameImage');
    const priceInput = document.getElementById('gamePrice');
    const discountInput = document.getElementById('gameDiscount');
    
    const name = nameInput.value.trim();
    const image = imageInput.value.trim();
    const price = parseFloat(priceInput.value);
    let discount = parseFloat(discountInput.value);
    
    // التحقق من صحة المدخلات
    if (!name || !image || isNaN(price) || price <= 0) {
        showFormMessage('الرجاء تعبئة جميع الحقول بشكل صحيح', 'error');
        return;
    }
    
    if (isNaN(discount)) discount = 0;
    if (discount < 0) discount = 0;
    if (discount > 90) discount = 90;
    
    const newGame = {
        id: nextId++,
        name: name,
        image: image,
        price: price,
        discount: discount
    };
    
    games.unshift(newGame); // إضافة اللعبة في البداية
    renderGames();
    renderOffers();
    
    // مسح النموذج
    nameInput.value = '';
    imageInput.value = '';
    priceInput.value = '';
    discountInput.value = '0';
    
    showFormMessage(`تم إضافة لعبة "${name}" بنجاح! 🎮`, 'success');
    
    // التمرير إلى قسم الألعاب
    setTimeout(() => {
        document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

// شراء لعبة
function buyGame(gameId) {
    const game = games.find(g => g.id === gameId);
    if (game) {
        const discountedPrice = game.price * (1 - game.discount / 100);
        alert(`🎮 تم إضافة "${game.name}" إلى السلة!\nالسعر بعد الخصم: $${discountedPrice.toFixed(2)}`);
    }
}

// عرض رسائل عامة
function showMessage(message, type) {
    const messageDiv = document.getElementById('formMessage');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = `form-message ${type}`;
        setTimeout(() => {
            messageDiv.textContent = '';
            messageDiv.className = 'form-message';
        }, 3000);
    }
}

// عرض رسائل النموذج
function showFormMessage(message, type) {
    const messageDiv = document.getElementById('formMessage');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = `form-message ${type}`;
        setTimeout(() => {
            messageDiv.textContent = '';
            messageDiv.className = 'form-message';
        }, 3000);
    }
}

// قائمة التنقل المتجاوبة
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

// التنقل النشط
function setActiveNavLink() {
    const sections = ['home', 'offers', 'games', 'add-game'];
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                const sectionTop = element.offsetTop;
                const sectionHeight = element.clientHeight;
                if (pageYOffset >= sectionTop - 200) {
                    current = section;
                }
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    });
}

// تأثيرات التمرير
function setupScrollEffects() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// زر استكشاف الألعاب
function setupExploreButton() {
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    renderGames();
    renderOffers();
    setupMobileMenu();
    setActiveNavLink();
    setupScrollEffects();
    setupExploreButton();
    
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreGames);
    }
    
    const addGameForm = document.getElementById('addGameForm');
    if (addGameForm) {
        addGameForm.addEventListener('submit', addNewGame);
    }
    
    // تأثير ظهور العناصر عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.game-card, .offer-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});
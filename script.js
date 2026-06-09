document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const bodyEl = document.body;

    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);
    bodyEl.setAttribute('data-theme', savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlEl.setAttribute('data-theme', newTheme);
        bodyEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Mobile Navigation
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
        });
    });

    // Active Navigation Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // Typing Effect
    const words = ["Java Backend Intern", "Sinh viên Đại học Bách Khoa", "Đam mê Lập trình"];
    let i = 0;
    let timer;

    function typingEffect() {
        let word = words[i].split("");
        var loopTyping = function() {
            if (word.length > 0) {
                document.getElementById('typing-text').innerHTML += word.shift();
            } else {
                setTimeout(deletingEffect, 2000);
                return false;
            }
            timer = setTimeout(loopTyping, 100);
        };
        loopTyping();
    }

    function deletingEffect() {
        let word = words[i].split("");
        var loopDeleting = function() {
            if (word.length > 0) {
                word.pop();
                document.getElementById('typing-text').innerHTML = word.join("");
            } else {
                if (words.length > (i + 1)) {
                    i++;
                } else {
                    i = 0;
                }
                setTimeout(typingEffect, 500);
                return false;
            }
            timer = setTimeout(loopDeleting, 60);
        };
        loopDeleting();
    }

    typingEffect();

    // Skills Animation on Scroll
    const skillSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const percentage = bar.getAttribute('data-percentage');
                    bar.style.width = percentage + '%';
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    if (skillSection) {
        skillObserver.observe(skillSection);
    }

    // Scroll Reveal Effect
    const revealElements = document.querySelectorAll('.reveal-element');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                revealObserver.unobserve(entry.target); // Reveal once
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Project Details Modal
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalImg = document.getElementById('modal-img');
    const modalTech = document.getElementById('modal-tech');
    const modalFullDesc = document.getElementById('modal-full-desc');
    const modalFeaturesList = document.getElementById('modal-features-list');
    const modalGithubBtn = document.getElementById('modal-github-btn');

    // Projects Data
    const projectsData = {
        'e-commerce': {
            title: 'Hệ thống Backend E-Commerce REST API',
            img: 'assets/ecommerce.png',
            tech: ['Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Redis', 'Docker'],
            desc: 'Dự án Backend cho trang thương mại điện tử quy mô nhỏ đến vừa, giải quyết các bài toán về hiệu năng truy vấn, bảo mật và lưu trữ giỏ hàng hiệu quả.',
            features: [
                'Thiết kế database chuẩn hóa bằng MySQL, tối ưu hóa truy vấn thông qua indexing.',
                'Áp dụng Spring Security & JWT cho quá trình Authentication, Authorization phân quyền ADMIN/USER.',
                'Tích hợp Redis Cache để tối ưu hiệu năng hiển thị danh sách sản phẩm và quản lý thông tin giỏ hàng tạm thời.',
                'Xây dựng cơ chế thanh toán giả lập thông qua RESTful APIs, thiết lập gửi email thông báo khi đơn hàng thành công bằng Spring Mail.',
                'Dockerize toàn bộ ứng dụng (Spring Boot, MySQL, Redis) giúp triển khai môi trường phát triển nhanh chóng.'
            ],
            github: 'https://github.com/vietnam-java-developer/ecommerce-backend-api'
        },
        'library': {
            title: 'Hệ thống Quản lý Thư viện Số',
            img: 'assets/library.png',
            tech: ['Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'Thymeleaf', 'Bootstrap'],
            desc: 'Một hệ thống quản lý toàn diện dành cho thủ thư và độc giả mượn trả sách trực tuyến, tập trung vào việc quản lý dữ liệu chặt chẽ và giao diện trực quan.',
            features: [
                'Sử dụng Spring Data JPA kết hợp PostgreSQL để quản lý hàng ngàn bản ghi sách, tác giả và độc giả.',
                'Thiết lập ràng buộc cơ sở dữ liệu để giải quyết bài toán mượn quá hạn, số lượng sách tồn kho tối đa.',
                'Tích hợp giao diện quản trị Admin trực quan bằng Thymeleaf & Bootstrap kết hợp Ajax tăng trải nghiệm người dùng.',
                'Tự động lập lịch gửi email nhắc nhở độc giả khi sắp đến hạn trả sách (Spring Scheduler).',
                'Hỗ trợ xuất báo cáo thống kê định dạng Excel (Sử dụng Apache POI).'
            ],
            github: 'https://github.com/vietnam-java-developer/library-management'
        },
        'chat': {
            title: 'Ứng dụng Chat Room Thời gian thực',
            img: 'assets/chat.png',
            tech: ['Java WebSocket', 'Spring Boot', 'STOMP', 'RabbitMQ', 'HTML/JS'],
            desc: 'Hệ thống chat đa phòng thời gian thực, hỗ trợ hàng trăm kết nối đồng thời với độ trễ tối thiểu nhờ kiến trúc Message Broker.',
            features: [
                'Sử dụng Spring WebSocket kết hợp giao thức STOMP để truyền tải tin nhắn thời gian thực giữa client và server.',
                'Tích hợp RabbitMQ đóng vai trò làm Message Broker ngoài để điều hướng tin nhắn tin cậy và có khả năng mở rộng (Scale out).',
                'Quản lý trạng thái trực tuyến (Online/Offline) của người dùng thời gian thực.',
                'Hỗ trợ tính năng lịch sử tin nhắn lưu trữ tạm bằng MySQL.',
                'Giao diện giao tiếp tối giản, tải tin nhắn mượt mà thông qua kết nối Socket ổn định.'
            ],
            github: 'https://github.com/vietnam-java-developer/realtime-chat'
        }
    };

    // Open Modal
    document.querySelectorAll('.view-project-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = btn.getAttribute('data-project');
            const data = projectsData[projectId];

            if (data) {
                modalTitle.textContent = data.title;
                modalImg.src = data.img;
                
                // Clear and add tags
                modalTech.innerHTML = '';
                data.tech.forEach(t => {
                    const span = document.createElement('span');
                    span.className = 'project-tag';
                    span.textContent = t;
                    modalTech.appendChild(span);
                });

                modalFullDesc.textContent = data.desc;

                // Clear and add features
                modalFeaturesList.innerHTML = '';
                data.features.forEach(f => {
                    const li = document.createElement('li');
                    li.textContent = f;
                    modalFeaturesList.appendChild(li);
                });

                modalGithubBtn.href = data.github;

                // Open modal
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Disable background scroll
            }
        });
    });

    // Close Modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Contact Form Validation and Action Mockup
    const contactForm = document.getElementById('cv-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi...';
            
            // Simulating API call
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Đã gửi thành công!';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)'; // Emerald Green
                
                // Reset after 3 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }
});

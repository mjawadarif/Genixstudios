document.addEventListener('DOMContentLoaded', () => {
    // Rocket Cursor & Canvas Fuel Emission
    const cursor = document.querySelector('.cursor');
    const cursorText = cursor ? cursor.querySelector('.cursor-text') : null;
    const canvas = document.getElementById('fuel-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;

    if (cursor && canvas && ctx && window.matchMedia("(pointer: fine)").matches) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let lastX = 0, lastY = 0;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const particles = [];
        let currentHue = 0;

        class FuelParticle {
            constructor(x, y, angle, hue) {
                this.x = x;
                this.y = y;
                const speed = Math.random() * 3.5 + 1.5;
                const spreadAngle = angle + (Math.random() - 0.5) * 0.7;
                this.vx = Math.cos(spreadAngle) * speed;
                this.vy = Math.sin(spreadAngle) * speed;
                this.size = Math.random() * 5 + 2.5;
                const particleHue = (hue + (Math.random() * 40 - 20)) % 360;
                this.color = `hsl(${particleHue}, 90%, 55%)`;
                this.alpha = 1;
                this.life = Math.random() * 22 + 15;
                this.maxLife = this.life;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.size *= 0.94;
                this.alpha = this.life / this.maxLife;
                this.life--;
            }

            draw(context) {
                context.save();
                context.globalAlpha = Math.max(0, this.alpha);
                context.fillStyle = this.color;
                context.beginPath();
                context.arc(this.x, this.y, Math.max(0, this.size), 0, Math.PI * 2);
                context.fill();
                context.restore();
            }
        }

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animateCursorAndFuel = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;

            cursorX += dx * 0.25;
            cursorY += dy * 0.25;

            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;

            const moveDx = cursorX - lastX;
            const moveDy = cursorY - lastY;
            const dist = Math.hypot(moveDx, moveDy);

            const moveAngle = Math.atan2(moveDy, moveDx);
            const emitAngle = moveAngle + Math.PI;

            const rocketSvg = cursor.querySelector('.rocket-svg');
            if (rocketSvg && dist > 1) {
                const rotationDeg = (moveAngle * 180 / Math.PI) + 90;
                rocketSvg.style.transform = `rotate(${rotationDeg}deg)`;
            }

            currentHue = (currentHue + 3) % 360;

            if (dist > 1.5) {
                for (let i = 0; i < 3; i++) {
                    particles.push(new FuelParticle(cursorX, cursorY, emitAngle, currentHue));
                }
            }

            lastX = cursorX;
            lastY = cursorY;

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.update();
                p.draw(ctx);
                if (p.life <= 0 || p.size <= 0.1) {
                    particles.splice(i, 1);
                }
            }

            requestAnimationFrame(animateCursorAndFuel);
        };
        animateCursorAndFuel();

        document.addEventListener('mouseover', (e) => {
            const btnInquire = e.target.closest('.btn-inquire, .stage-cta-btn');
            const filterBtn = e.target.closest('.portfolio-filter-btn');
            const dynamicCard = e.target.closest('.dynamic-card');
            const folderTab = e.target.closest('.folder-tab');
            const popoutChip = e.target.closest('.popout-chip');
            const navLink = e.target.closest('.nav-link, .brand-logo');
            const heroCard = e.target.closest('.hero-main-card, .hero-floating-card');
            const serviceCard3D = e.target.closest('.services-3d-main-card, .services-floating-card');

            if (watermark) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'MORPH';
            } else if (heroCard) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'SPECIALIST';
            } else if (serviceCard3D) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'CAPABILITY';
            } else if (folderTab) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'SELECT';
            } else if (popoutChip) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'FEATURE';
            } else if (btnInquire) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'CONNECT';
            } else if (filterBtn) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'FILTER';
            } else if (dynamicCard) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'PREVIEW';
            } else if (navLink) {
                cursor.classList.add('has-text');
                if (cursorText) cursorText.innerText = 'GO';
            } else {
                cursor.classList.remove('has-text');
                if (cursorText) cursorText.innerText = '';
            }
        });
    }

    // 3D Parallax Tilt Hero UI Stage (Adrian Rusnac / Vivid Motion Style)
    const heroSection = document.getElementById('hero-section');
    const stage3D = document.getElementById('hero-3d-stage');

    if (heroSection && stage3D && window.matchMedia("(pointer: fine)").matches) {
        let targetRotateX = 0, targetRotateY = 0;
        let currentRotateX = 0, currentRotateY = 0;

        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            targetRotateY = x * 22; // max tilt
            targetRotateX = -y * 22;
        });

        heroSection.addEventListener('mouseleave', () => {
            targetRotateX = 0;
            targetRotateY = 0;
        });

        const animate3DStage = () => {
            currentRotateX += (targetRotateX - currentRotateX) * 0.08;
            currentRotateY += (targetRotateY - currentRotateY) * 0.08;

            stage3D.style.transform = `rotateX(${currentRotateX.toFixed(2)}deg) rotateY(${currentRotateY.toFixed(2)}deg)`;

            requestAnimationFrame(animate3DStage);
        };
        animate3DStage();
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Core Services Dataset for 3D Perspective Stage (Hero UI Animation Style)
    const servicesData = [
        {
            category: "01 / Video",
            badge: "01 / Video",
            proofBadge: "Verified Retention Track Record",
            title: "Direct Response Video Editing",
            desc: "High-retention Video Sales Letters (VSLs), paid ad creatives, talking-head edits, green-screen productions, and 2D motion graphics. Every cut is engineered around algorithmic attention spans and psychological conversion frameworks (AIDA / PAS) — built for measurable sales velocity.",
            chips: [
                "⚡ 3-Sec Hook Retention",
                "📐 9:16 & 1:1 Multi-Format",
                "🎧 Custom Sound Design",
                "🎬 Kinetic Motion Titles",
                "🚀 Split-Testing Iterations"
            ],
            deliverables: [
                "Hook-first 3-second retention engineering",
                "Multi-format ad variations (9:16, 1:1, 16:9)",
                "Custom sound design & kinetic captions",
                "Pacing & B-roll injection for zero drop-off",
                "Fast iterative split-testing cuts"
            ],
            tags: ["After Effects", "Premiere Pro", "DaVinci Resolve", "CapCut", "AIDA / PAS", "Sound Design"],
            proof: "60-second direct response spec ad for Revive IV Lounge, built on ElevenLabs AI voiceover + Premiere Pro with 85%+ initial retention.",
            portfolioCategory: "DR Video",
            // 3D Stage Visual Data
            artIcon: "🎬",
            artCategory: "DR Video",
            artHeadline: "Direct Response Video Production",
            artSub: "Algorithmic attention retention & psychological conversion cuts.",
            metricIcon: "⚡",
            metricVal: "85%+",
            metricLbl: "3-Sec Hook Retention",
            proofTitle: "Revive IV Lounge Spec Ad",
            proofSub: "Verified Performance",
            stackTags: ["Premiere Pro", "After Effects", "DaVinci"]
        },
        {
            category: "02 / Image",
            badge: "02 / Image",
            proofBadge: "300 DPI Museum Grade",
            title: "Print-Grade Upscaling & Photo Restoration",
            desc: "Specialized high-fidelity image enlargement, noise reduction, detail restoration, and automated color balancing. We take low-res or AI-generated inputs and output museum-grade, 300 DPI print-ready creative assets that hold up flawlessly on billboards, retail walls, and luxury packaging.",
            chips: [
                "🔍 Lossless 4x - 16x Upscale",
                "🖨️ 300 DPI CMYK Separation",
                "✨ Artifact & Grain Recovery",
                "⚙️ Photoshop Batch Automation",
                "🖼️ Fine-Art Texture Fidelity"
            ],
            deliverables: [
                "Lossless 4x - 16x enlargement & sharpening",
                "Museum-grade 300 DPI CMYK / RGB separation",
                "Scratch, grain & artifact restoration",
                "Photoshop batch automation pipelines",
                "Fine-art texture & edge fidelity recovery"
            ],
            tags: ["Photoshop", "300 DPI Print", "Custom Upscaling", "Batch Automation", "Noise Reduction"],
            proof: "Large-format wall décor & fine art canvas prints output at 300 DPI for luxury retainer client Crib of Art (Netherlands).",
            portfolioCategory: "Print Art",
            // 3D Stage Visual Data
            artIcon: "🖼️",
            artCategory: "Print Art",
            artHeadline: "300 DPI High-Resolution Art Engine",
            artSub: "Lossless detail recovery & CMYK separation for luxury print.",
            metricIcon: "🔍",
            metricVal: "300 DPI",
            metricLbl: "Museum-Grade Scaling",
            proofTitle: "Crib of Art (Netherlands)",
            proofSub: "Large-Format Retainer",
            stackTags: ["Photoshop", "Topaz AI", "CMYK Batch"]
        },
        {
            category: "03 / Design",
            badge: "03 / Design",
            proofBadge: "High-CTR Conversion Design",
            title: "Graphic Design & Product Creative",
            desc: "Custom digital marketing creative, lifestyle product mockups, and high-impact social assets designed to maximize click-through rates (CTR). We merge luxury aesthetics with conversion design so your brand commands authority across every paid channel.",
            chips: [
                "🎯 High-CTR Paid Ad Creatives",
                "💎 AI Lifestyle Product Shoots",
                "📦 Luxury Packaging & Collateral",
                "📱 Thumb-Stopping Social Sets",
                "🎨 Complete Brand Toolkits"
            ],
            deliverables: [
                "High-converting static & carousel ad sets",
                "Hyper-realistic AI lifestyle product shoots",
                "Branded marketing collateral & packaging",
                "Thumb-stopping social visual systems",
                "Complete visual asset toolkits for media buyers"
            ],
            tags: ["Photoshop", "Illustrator", "AI Imaging", "E-commerce Art", "Ad Creatives"],
            proof: "Hyper-realistic product photography and creative suite for luxury jewelry and e-commerce beauty brands.",
            portfolioCategory: "AI Product Photo",
            // 3D Stage Visual Data
            artIcon: "✨",
            artCategory: "Creative Design",
            artHeadline: "Conversion-Led Visual Systems",
            artSub: "Thumb-stopping lifestyle imagery & brand collateral.",
            metricIcon: "💎",
            metricVal: "2.8x",
            metricLbl: "Average CTR Lift",
            proofTitle: "Luxury Beauty & Jewelry",
            proofSub: "Brand Growth Suite",
            stackTags: ["Illustrator", "Photoshop", "AI Imaging"]
        },
        {
            category: "04 / Google Ads",
            badge: "04 / Google Ads",
            proofBadge: "Google Certified Specialist",
            title: "Certified Google Ads & YouTube Video Creative",
            desc: "As a Certified Google Ads Creative Specialist, we design video and banner creative optimized specifically for Google's bidding algorithms. Complete asset suites crafted to maximize Ad Rank, boost CTR, lower Cost-Per-Click (CPC), and maintain 100% Google policy compliance.",
            chips: [
                "▶️ YouTube In-Stream Video",
                "⚡ Performance Max Full Suites",
                "📱 Vertical YouTube Shorts Ads",
                "★ Responsive Display Banners",
                "🛡️ 100% Policy Compliance"
            ],
            deliverables: [
                "Skippable & non-skippable YouTube In-Stream ads",
                "Complete Performance Max video & image suites",
                "High-CTR animated & responsive display banners",
                "Bumper ads & vertical YouTube Shorts creative",
                "Algorithmic compliance & Quality Score optimization"
            ],
            tags: ["Google Ads Certified", "YouTube In-Stream", "Performance Max", "YouTube Shorts", "Display Banners"],
            proof: "High-CTR YouTube In-Stream & PMax video ad campaigns with 100% Google policy compliance and optimized Quality Scores.",
            portfolioCategory: "Google Ads",
            // 3D Stage Visual Data
            artIcon: "🎯",
            artCategory: "Google Certified",
            artHeadline: "Algorithmic Ad Optimization",
            artSub: "PMax and YouTube video suites built for lower CPCs.",
            metricIcon: "★",
            metricVal: "100%",
            metricLbl: "Policy Compliance",
            proofTitle: "YouTube In-Stream & PMax",
            proofSub: "Certified Optimization",
            stackTags: ["Google Ads", "YouTube Shorts", "PMax Suite"]
        },
        {
            category: "05 / Support",
            badge: "05 / Support",
            proofBadge: "98%+ CSAT Retention",
            title: "Dedicated Customer Service & Support Operations",
            desc: "Dedicated, high-touch customer experience management for scaling e-commerce stores and digital brands. We handle multi-channel inquiries, order status tracking, returns/disputes, and VIP client support with lightning-fast response times so your brand retains more customers.",
            chips: [
                "💬 24/7 Live Chat & Ticketing",
                "🛒 Shopify, Gorgias & Zendesk",
                "📦 Order Tracking & Returns",
                "🛡️ Chargeback & Dispute Defense",
                "📈 Proactive LTV Retention"
            ],
            deliverables: [
                "24/7 or coverage-based live chat & email ticketing",
                "Shopify, Gorgias & Zendesk deep integration",
                "Order tracking, returns & chargeback mitigation",
                "SOP creation & canned response architecture",
                "Proactive customer retention & dispute prevention"
            ],
            tags: ["Zendesk", "Gorgias", "Shopify CX", "Live Chat", "Email Ticketing", "Omnichannel"],
            proof: "End-to-end multi-channel ticket resolution and customer satisfaction management for 7-figure e-commerce stores with 98%+ CSAT.",
            portfolioCategory: "DR Video",
            // 3D Stage Visual Data
            artIcon: "💬",
            artCategory: "CX Operations",
            artHeadline: "Full-Cycle Support Operations",
            artSub: "Fast ticket resolution, chargeback defense & CSAT growth.",
            metricIcon: "🛡️",
            metricVal: "98%+",
            metricLbl: "CSAT Resolution",
            proofTitle: "7-Figure Shopify Brands",
            proofSub: "Omnichannel Support",
            stackTags: ["Zendesk", "Gorgias", "Shopify CX"]
        }
    ];

    // Minimalist 3D Services Stage Controller (Hero UI Animation Style)
    const folderTabs = document.querySelectorAll('.folder-tab');
    const stageCard = document.getElementById('stage-card');
    const stageCatPill = document.getElementById('stage-cat-pill');
    const stageProofBadge = document.getElementById('stage-proof-badge');
    const stageTitle = document.getElementById('stage-title');
    const stageDesc = document.getElementById('stage-desc');
    const stageChips = document.getElementById('stage-chips');
    const stageDeliverablesList = document.getElementById('stage-deliverables-list');
    const stagePortfolioBtn = document.getElementById('stage-portfolio-btn');

    // 3D Stage Elements
    const s3dCategoryTag = document.getElementById('s3d-category-tag');
    const s3dArtIcon = document.getElementById('s3d-art-icon');
    const s3dCardHeadline = document.getElementById('s3d-card-headline');
    const s3dCardSub = document.getElementById('s3d-card-sub');
    const s3dSatIcon = document.getElementById('s3d-sat-icon');
    const s3dSatVal = document.getElementById('s3d-sat-val');
    const s3dSatLbl = document.getElementById('s3d-sat-lbl');
    const s3dSatProofText = document.getElementById('s3d-sat-proof-text');
    const s3dSatProofSub = document.getElementById('s3d-sat-proof-sub');
    const s3dSatTags = document.getElementById('s3d-sat-tags');

    let currentActiveServiceIndex = 0;

    const renderStageService = (index, animate = true) => {
        const data = servicesData[index];
        if (!data || !stageCard) return;

        currentActiveServiceIndex = index;

        const updateContent = () => {
            // Left Column Text
            if (stageCatPill) stageCatPill.innerText = data.badge;
            if (stageProofBadge) stageProofBadge.innerText = data.proofBadge;
            if (stageTitle) stageTitle.innerText = data.title;
            if (stageDesc) stageDesc.innerText = data.desc;

            if (stageChips) {
                stageChips.innerHTML = data.chips.map(chip => `<span class="popout-chip">${chip}</span>`).join('');
            }

            if (stageDeliverablesList) {
                stageDeliverablesList.innerHTML = data.deliverables.map(d => `<li>${d}</li>`).join('');
            }

            // Right Column 3D Stage Center Card & Satellite Badges
            if (s3dCategoryTag) s3dCategoryTag.innerText = data.artCategory;
            if (s3dArtIcon) s3dArtIcon.innerText = data.artIcon;
            if (s3dCardHeadline) s3dCardHeadline.innerText = data.artHeadline;
            if (s3dCardSub) s3dCardSub.innerText = data.artSub;

            if (s3dSatIcon) s3dSatIcon.innerText = data.metricIcon;
            if (s3dSatVal) s3dSatVal.innerText = data.metricVal;
            if (s3dSatLbl) s3dSatLbl.innerText = data.metricLbl;

            if (s3dSatProofText) s3dSatProofText.innerText = data.proofTitle;
            if (s3dSatProofSub) s3dSatProofSub.innerText = data.proofSub;

            if (s3dSatTags) {
                s3dSatTags.innerHTML = data.stackTags.map(tag => `<span>${tag}</span>`).join('');
            }
        };

        if (animate) {
            stageCard.classList.add('is-switching');
            setTimeout(() => {
                updateContent();
                stageCard.classList.remove('is-switching');
            }, 160);
        } else {
            updateContent();
        }
    };

    // Initialize Stage on load
    renderStageService(0, false);

    folderTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const idx = parseInt(tab.getAttribute('data-index'), 10);
            if (idx === currentActiveServiceIndex) return;

            folderTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });

            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            renderStageService(idx, true);
        });
    });

    // 3D Parallax Tilt for Services Stage (Hero UI Animation Style)
    const servicesSection = document.getElementById('services');
    const services3DStage = document.getElementById('services-3d-stage');

    if (servicesSection && services3DStage && window.matchMedia("(pointer: fine)").matches) {
        let sTargetRotateX = 0, sTargetRotateY = 0;
        let sCurrentRotateX = 0, sCurrentRotateY = 0;

        servicesSection.addEventListener('mousemove', (e) => {
            const rect = servicesSection.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            sTargetRotateY = x * 20; // 10 deg tilt
            sTargetRotateX = -y * 20;
        });

        servicesSection.addEventListener('mouseleave', () => {
            sTargetRotateX = 0;
            sTargetRotateY = 0;
        });

        const animateServices3DStage = () => {
            sCurrentRotateX += (sTargetRotateX - sCurrentRotateX) * 0.08;
            sCurrentRotateY += (sTargetRotateY - sCurrentRotateY) * 0.08;

            services3DStage.style.transform = `rotateX(${sCurrentRotateX.toFixed(2)}deg) rotateY(${sCurrentRotateY.toFixed(2)}deg)`;

            requestAnimationFrame(animateServices3DStage);
        };
        animateServices3DStage();
    }

    if (stagePortfolioBtn) {
        stagePortfolioBtn.addEventListener('click', () => {
            const currentData = servicesData[currentActiveServiceIndex];
            const portfolioSection = document.getElementById('portfolio');
            if (portfolioSection) {
                window.scrollTo({
                    top: portfolioSection.offsetTop,
                    behavior: 'smooth'
                });
            }
            if (currentData && currentData.portfolioCategory) {
                const targetBtn = Array.from(document.querySelectorAll('.portfolio-filter-btn'))
                    .find(btn => btn.innerText.trim().toLowerCase() === currentData.portfolioCategory.toLowerCase());
                if (targetBtn) {
                    targetBtn.click();
                }
            }
        });
    }

    // Portfolio Data
    const portfolioData = [
        // Direct response video
        { category: "DR Video", id: "1mEUHmbtB3_7zFl7aPf9NCpexqIOcInrX" },
        { category: "DR Video", id: "19kgHC2bmZ_XfT6Rc-6-95XO5g06iXKyW" },
        { category: "DR Video", id: "1Q6_iWexLOxC5sO7TZGAD_Jo03VuRTunv" },
        { category: "DR Video", id: "1YaZr0JA7Ve84gb0Tlwqc9nRXNhybiJNH" },
        // Google Ads Certified Creative
        { category: "Google Ads", title: "YouTube In-Stream Ad", id: "1mEUHmbtB3_7zFl7aPf9NCpexqIOcInrX" },
        { category: "Google Ads", title: "Performance Max Asset", id: "19kgHC2bmZ_XfT6Rc-6-95XO5g06iXKyW" },
        { category: "Google Ads", title: "YouTube Shorts Ad", id: "1Q6_iWexLOxC5sO7TZGAD_Jo03VuRTunv" },
        // UGC
        { category: "UGC", id: "1cQV16htOYeakYYUwi6Z7pWHqf-QjicAG" },
        // Art enhancement for print
        { category: "Print Art", title: "Before", id: "1FGHxNMj0SjQyJpBTRMdPAoheoT35Ys10" },
        { category: "Print Art", title: "Before", id: "1WI1-SCSsMAEBfVVJMoT505jYx9ntKnOV" },
        { category: "Print Art", title: "After", id: "17Ku0VkT6SiC_07Ts9CFOUWYBRwVTBSf4" },
        { category: "Print Art", title: "After", id: "1jp1L4BD0sgZ4WolQKrL8XircPjcV22Ng" },
        // AI generated Ad
        { category: "AI Ad", id: "1xGCg9ydL8K3XY6ZiNuT-UM3PB6_66hP7" },
        { category: "AI Ad", id: "1EpXYRTq2kxs2KpV_kAWZC99F4_4dXnHu" },
        { category: "AI Ad", id: "17tLUcDb1vDba5ppguN9EH29a-55Xapsg" },
        { category: "AI Ad", id: "1UO0It7PIJ4xWmGWP4iaJp9RSEHQlNkyU" },
        { category: "AI Ad", id: "1QAo4PsQqg6BfRKcgrGVTFNOiRcfoERZy" },
        { category: "AI Ad", id: "1pL2R3kRw8MNoKzRuXNrcHR4T-9qGEPBD" },
        { category: "AI Ad", id: "1q_1kiP3QTxAVnjejg5Nthfo-__-0NDpA" },
        { category: "AI Ad", id: "18a22TGgMXKNBNWqu8wB49_m-z1XsuFHS" },
        // AI generated video
        { category: "AI Video", id: "1NmHvQBqDjvO_2Egf6_gGC45yJU4qhxFd" },
        { category: "AI Video", id: "1nNeuy9UlirflYAM62uJQgOHuxqtjTZCu" },
        { category: "AI Video", id: "1WukkvVSqdVCpkC7_gZXf0w1Dt59MuC5X" },
        { category: "AI Video", id: "18g41D_rkn4aTOujCuQhPkORx_eqJu8d-" },
        { category: "AI Video", id: "1fLGWR6s-Xu2NohSFjL8MvgeygBg_qowA" },
        { category: "AI Video", id: "1W7cTdws9_keeboMHQNrjXDvOh7pFo88V" },
        // Explainer videos
        { category: "Explainer", id: "1_MlB8rShx36kCFJggWD4phoN1BzhzKbt" },
        { category: "Explainer", id: "11RARjuBBe0BP4i8fKORy4MZjVv9VbMpx" },
        { category: "Explainer", id: "1zW1dfqTKNjQyiA-jkA58Wx6V9vXOcJqU" },
        // Real estate videos
        { category: "Real Estate Video", id: "1VRPJJdBTRFCzge-3Fi9svjJKbuImVtID" },
        { category: "Real Estate Video", id: "1iB2FjQLc_8dGr2qhtQjOgybFfZiN5pXs" },
        { category: "Real Estate Video", id: "1V7jAuQSWB-xc1NL3Io50yrlqQt8f3h1O" },
        { category: "Real Estate Video", id: "1Bj6RMohKBgJV6VvgHphRYGe6kKBJ4rVd" },
        // Youtube videos
        { category: "YouTube", id: "1uB2jpqEI_CRDX7uTSmKRswfPxLjrKcrg" },
        { category: "YouTube", id: "1AjfFuWGJAJvuScWseqa2ZFUnH67905qQ" },
        // Real estate Photos
        { category: "Real Estate Photo", id: "131Ucj09M5ORq0U79iyZRtBvIiQmkItX-" },
        { category: "Real Estate Photo", id: "1ol7t8_GNGdJXqR1Xz-YLfV0xKH5sbRjM" },
        { category: "Real Estate Photo", id: "18ig0BHpupMg75HT_Nagnwd4V4g9Tc9c-" },
        { category: "Real Estate Photo", id: "1MkOviAFsmbwAZ6_D4k-3P6zdM0DFhhGV" },
        { category: "Real Estate Photo", id: "1O_n_eeo3EPgrQc_Ja35LkusDKX76jvq5" },
        { category: "Real Estate Photo", id: "1XLZ96atAXm-Nfno7oHRu9VRV9EHe9S3s" },
        { category: "Real Estate Photo", id: "1hlCSq1ILuT39ireDeGNRihML47JV6VZm" },
        { category: "Real Estate Photo", id: "1vE9ephusqcvYwzvOCx0lsIoOYquiqFLv" },
        { category: "Real Estate Photo", id: "1ykef7R7xDmX9X9QZstWv89NEDuG5pBrP" },
        { category: "Real Estate Photo", id: "1JTv0lNWxo-_xcLep9pDLtgqI5AE_24dx" },
        { category: "Real Estate Photo", id: "15Xgeq5F1qv3ijaQUsGtJtJFAsHD7UQlC" },
        { category: "Real Estate Photo", id: "1Hdak9vdmrHKUy0hqm_ve8AR8HwORlKS1" },
        // Product photos (AI generated)
        { category: "AI Product Photo", id: "1k_-WJ6w03PHIfmk-_4jzp7lx2lRGhD7N" },
        { category: "AI Product Photo", id: "1-DE7ohpoNFOSenNyO7PhfPmRZYcXK767" },
        { category: "AI Product Photo", id: "1jTJ5rUNewqnZPmbCwH7Ad1ouUjVK5Nwi" },
        { category: "AI Product Photo", id: "1qBMfLLgq8c24nEqtlRsc7Yq3c3XVsarp" },
        { category: "AI Product Photo", id: "139O8E3eXPfKLkKVvPoK7x5cGX1FkK0Ng" },
        { category: "AI Product Photo", id: "1MdH8hCCR0BM1nMcGC5mhyHeZYqO-YWjs" },
        { category: "AI Product Photo", id: "1a4Its93upOub_L0JtWJiw00CSSubdwpB" },
        { category: "AI Product Photo", id: "1TLxdILbxbWOea0VJTGNKcdAvX5n6RKRx" },
        { category: "AI Product Photo", id: "12HbWTb79OfJpqkGKiW4yppeXuzVy6w6w" },
        { category: "AI Product Photo", id: "1tdCSrpHxWa0Ln8p0XrjdIN7PI5rHgFJq" },
        // E commerce product photo shoots
        { category: "E-Comm Photo", id: "14e9T0k7OrHCWpcj7KLyRk702cZldxZyD" },
        { category: "E-Comm Photo", id: "1ldYkvEafteS6BeFhZklwry3BcZL96JCC" },
        { category: "E-Comm Photo", id: "1o8Eqp-Eh4VDmSMsfN-8Zsvk6iPgxBm-O" },
        { category: "E-Comm Photo", id: "1vMhwrJe7pzBd5OabZM0NEUdq3STf9t6t" },
        { category: "E-Comm Photo", id: "1_D96csN__VXXkQeo-diveytb40J9cpE7" },
        { category: "E-Comm Photo", id: "1G1UnoE2GwhmzS9JeoFpJg0QbgXeL-X63" },
        { category: "E-Comm Photo", id: "1CnyoALSEKXtZIe6qFyuwN_JCS6ciOLiS" },
        { category: "E-Comm Photo", id: "1BnPTp8qKyA2cU9bzpSOkzKDGbdavL_Ji" },
        { category: "E-Comm Photo", id: "14tm6bhv9av4KaCAuoIO5i3c_HRYCpa66" },
        { category: "E-Comm Photo", id: "14nXChxY6hMGyN7J2X6CEnqCNVi3BmxPt" },
        { category: "E-Comm Photo", id: "10wtN41GDhNPsLtJ_fl-S57EbH9M2e2z2" }
    ];

    const filterContainer = document.getElementById('portfolio-filters');
    const gridContainer = document.getElementById('portfolio-grid');

    if (filterContainer && gridContainer) {
        // Extract unique categories
        const categories = [...new Set(portfolioData.map(item => item.category))];

        // Setup initial default category
        let activeCategory = categories[0];

        // Create Filter Buttons
        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `portfolio-filter-btn ${cat === activeCategory ? 'active' : ''}`;
            btn.innerText = cat;
            btn.addEventListener('click', () => {
                document.querySelectorAll('.portfolio-filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeCategory = cat;
                renderGrid();
            });
            filterContainer.appendChild(btn);
        });

        // Render Grid Function with Real Video Thumbnail Covers
        const renderGrid = () => {
            gridContainer.innerHTML = '';
            const filtered = portfolioData.filter(item => item.category === activeCategory);

            filtered.forEach((item, index) => {
                const card = document.createElement('div');
                card.className = 'dynamic-card';
                const driveUrl = `https://drive.google.com/file/d/${item.id}/view?usp=sharing`;
                const previewUrl = `https://drive.google.com/file/d/${item.id}/preview`;
                const thumbnailUrl = `https://drive.google.com/thumbnail?id=${item.id}&sz=w800`;
                const isVideo = item.category.toLowerCase().includes('video') || item.category.toLowerCase().includes('ugc') || item.category.toLowerCase().includes('explainer') || item.category.toLowerCase().includes('dr') || item.category.toLowerCase().includes('youtube');

                card.innerHTML = `
                    <div class="media-container-box" style="background: #0D1619; width: 100%; aspect-ratio: 16/9; border: 1px solid var(--glass-border); overflow: hidden; position: relative; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.08);">
                        <div class="video-cover-card" data-src="${previewUrl}" style="width: 100%; height: 100%; position: relative; cursor: pointer;">
                            <img src="${thumbnailUrl}" alt="${item.category}" style="width: 100%; height: 100%; object-fit: cover; filter: brightness(0.85); transition: transform 0.4s ease, filter 0.4s ease;" class="cover-thumb-img" onerror="this.style.display='none';">
                            <div style="position: absolute; inset: 0; background: rgba(13, 22, 25, 0.35); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; transition: background 0.3s ease;" class="cover-overlay">
                                <div style="width: 52px; height: 52px; border-radius: 50%; background: #FF5722; color: #FFF; display: flex; align-items: center; justify-content: center; font-size: 1.3rem; padding-left: 3px; box-shadow: 0 6px 20px rgba(255,87,34,0.5); transition: transform 0.3s ease, background-color 0.3s ease;" class="play-btn-circle">▶</div>
                                <span style="color: #FDFBF7; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; text-shadow: 0 2px 4px rgba(0,0,0,0.6);">${isVideo ? 'Click to Play Video' : 'Click to View Asset'}</span>
                            </div>
                        </div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 2px;">
                        <span style="font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #0D2A30;">${item.title ? `${item.category} — ${item.title}` : item.category} #${index + 1}</span>
                        <a href="${driveUrl}" target="_blank" rel="noopener noreferrer" class="portfolio-direct-link" style="font-size: 0.8rem; font-weight: 600; color: #FF5722; text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
                            ${isVideo ? 'Watch Direct ↗' : 'View High-Res ↗'}
                        </a>
                    </div>
                `;

                // Click event: Seamlessly load live player iframe on demand
                const cover = card.querySelector('.video-cover-card');
                if (cover) {
                    cover.addEventListener('click', () => {
                        const src = cover.getAttribute('data-src');
                        const parent = cover.parentElement;
                        parent.innerHTML = `<iframe src="${src}" width="100%" height="100%" frameborder="0" style="position: absolute; top:0; left:0; width:100%; height:100%; border:none;" allow="autoplay" allowfullscreen></iframe>`;
                    });
                }

                gridContainer.appendChild(card);
            });
        };

        // Auto-stop previous videos when moving to a new video card
        let activeCardRef = null;
        gridContainer.addEventListener('mouseenter', (e) => {
            const card = e.target.closest('.dynamic-card');
            if (card && card !== activeCardRef) {
                gridContainer.querySelectorAll('.dynamic-card').forEach(otherCard => {
                    if (otherCard !== card) {
                        const iframe = otherCard.querySelector('iframe');
                        if (iframe && iframe.src) {
                            const src = iframe.src;
                            iframe.src = '';
                            iframe.src = src;
                        }
                    }
                });
                activeCardRef = card;
            }
        }, true);

        // Initial Render
        renderGrid();
    }

    // GSAP Animations
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Animations
        const tl = gsap.timeline();

        tl.to('.hero-title .word', {
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power4.out",
            delay: 0.2
        })
            .to('.hero-description', {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power2.out"
            }, "-=0.5")
            .to('.hero-visual', {
                opacity: 1,
                duration: 1.5,
                ease: "power2.out"
            }, "-=0.8");

        // Scroll animations for sections
        gsap.utils.toArray('.section-title').forEach(title => {
            gsap.from(title, {
                scrollTrigger: {
                    trigger: title,
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        });

        // Service Rows Entrance (Subtle Y-slide only, 100% Opacity)
        gsap.from('.service-row', {
            scrollTrigger: {
                trigger: '.services-list',
                start: "top 90%"
            },
            y: 20,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out"
        });
    }

    // Mobile Navigation Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn && navbar) {
        mobileMenuBtn.addEventListener('click', () => {
            navbar.classList.toggle('nav-open');
        });

        // Close menu when clicking a nav link
        document.querySelectorAll('.nav-items a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('nav-open');
            });
        });
    }

    // Web Audio API Cinematic Synthesizer Sound Generator
    let audioCtx = null;
    const playCinematicSound = (isHovering) => {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const now = audioCtx.currentTime;

            // Sub-Bass Oscillator Sweep
            const osc = audioCtx.createOscillator();
            const oscGain = audioCtx.createGain();

            osc.type = 'sine';
            const startFreq = isHovering ? 65 : 180;
            const endFreq = isHovering ? 160 : 50;

            osc.frequency.setValueAtTime(startFreq, now);
            osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.35);

            oscGain.gain.setValueAtTime(0.35, now);
            oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

            osc.connect(oscGain);
            oscGain.connect(audioCtx.destination);

            osc.start(now);
            osc.stop(now + 0.35);

            // Metallic Trailer Noise Sweep
            const bufferSize = Math.floor(audioCtx.sampleRate * 0.25);
            const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            const noise = audioCtx.createBufferSource();
            noise.buffer = buffer;

            const filter = audioCtx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(isHovering ? 400 : 800, now);
            filter.frequency.exponentialRampToValueAtTime(isHovering ? 1800 : 300, now + 0.25);
            filter.Q.value = 3;

            const noiseGain = audioCtx.createGain();
            noiseGain.gain.setValueAtTime(0.18, now);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

            noise.connect(filter);
            filter.connect(noiseGain);
            noiseGain.connect(audioCtx.destination);

            noise.start(now);
            noise.stop(now + 0.25);
        } catch (e) {
            // Audio context fallback if blocked
        }
    };

    // Text Scramble & Interactive Morphing (JAWAD <-> GENIX)
    const watermarkEl = document.getElementById('hero-watermark-text');
    if (watermarkEl) {
        const defaultText = watermarkEl.getAttribute('data-default') || 'JAWAD';
        const hoverText = watermarkEl.getAttribute('data-hover') || 'GENIX';
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&';
        let scrambleInterval = null;

        const scrambleTo = (targetText, isHovering) => {
            clearInterval(scrambleInterval);
            playCinematicSound(isHovering);

            let step = 0;
            const maxSteps = 10;

            scrambleInterval = setInterval(() => {
                let currentStr = '';
                for (let i = 0; i < targetText.length; i++) {
                    if (step / maxSteps > i / targetText.length) {
                        currentStr += targetText[i];
                    } else {
                        currentStr += chars[Math.floor(Math.random() * chars.length)];
                    }
                }
                watermarkEl.innerText = currentStr;
                step++;

                if (step > maxSteps) {
                    watermarkEl.innerText = targetText;
                    clearInterval(scrambleInterval);
                }
            }, 30);
        };

        watermarkEl.addEventListener('mouseenter', () => scrambleTo(hoverText, true));
        watermarkEl.addEventListener('mouseleave', () => scrambleTo(defaultText, false));
    }
});

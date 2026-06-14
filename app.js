const equipmentData = [
    {
        id: 1,
        nameHe: "מיקרוסקופ פלואורסנטי",
        nameEn: "Fluorescence Microscope",
        model: "Nikon Eclipse 80i",
        manufacturer: "Nikon",
        images: ["images/מיקרוסקופ.png"],
        status: "available",
        specs: [
            "Optical System: CFI60 Infinity Optical System",
            "Illumination: 100W Halogen & Epifluorescence",
            "Objectives: Plan Fluor 10x, 20x, 40x, 100x (Oil)",
            "Camera Port: Integrated photoport for digital imaging"
        ]
    },
    {
        id: 2,
        nameHe: "מקרר מעבדתי שולחני",
        nameEn: "Benchtop Refrigerator",
        model: "Infrico LER07S",
        manufacturer: "Infrico",
        images: ["images/מקרר מעבדתי שולחני.jpeg", "images/מקרר מעבדתי שולחני 2.jpeg"],
        status: "available",
        specs: [
            "Temp Range: +2°C to +8°C",
            "Capacity: 130 Liters",
            "Controller: Digital display with temperature alarms",
            "Cooling: Forced air ventilation for temp uniformity"
        ]
    },
    {
        id: 3,
        nameHe: "תנור מעבדתי",
        nameEn: "Laboratory Oven",
        model: "CARBOLITE PF30 (200)",
        manufacturer: "Carbolite Gero",
        images: ["images/תנור מעבדתי.jpeg"],
        status: "available",
        specs: [
            "Max Temp: 300°C",
            "Chamber Volume: 30 Liters",
            "Convection: Fan assisted (forced air)",
            "Controller: Digital PID microprocessor"
        ]
    },
    {
        id: 4,
        nameHe: "קבינת קרוסלינקר וחיטוי UV",
        nameEn: "UV Crosslinker & Sanitizing Cabinet",
        model: "XL-1000",
        manufacturer: "Spectroline",
        images: ["images/קבינת crosslinker וחיטוי UV.jpeg"],
        status: "available",
        specs: [
            "UV Wavelength: 254 nm shortwave UV",
            "Tubes: 5 x 8-watt UV dual-bipax tubes",
            "Exposure Control: Energy (mJ/cm²) or Time (min/sec)",
            "Chamber Size: 12\" W x 10\" D x 5\" H"
        ]
    },
    {
        id: 5,
        nameHe: "מיני צנטריפוגה (ספין דאון) X3",
        nameEn: "Mini Centrifuge (Spin Down) X3",
        model: "Mini-Spin Custom",
        manufacturer: "DLAB / Generic",
        images: ["images/מיני צנטריפוגות שולחניות ספין דאון.jpeg"],
        status: "available",
        specs: [
            "Max Speed: 7,000 RPM (approx. 2,680 x g)",
            "Capacity: 8 x 1.5/2.0mL tubes & 2 x PCR strips",
            "Operation: Quick spin by closing lid",
            "Safety: Electronic braking and lid lock"
        ]
    },
    {
        id: 6,
        nameHe: "צנטריפוגה ללוחיות",
        nameEn: "Mini Plate Centrifuge",
        model: "MINI-PLATE-1",
        manufacturer: "Major Science",
        images: ["images/צנטריפוגה ללוחיות.jpeg"],
        status: "available",
        specs: [
            "Speed: 2,500 RPM",
            "Capacity: 2 x 96-well PCR plates",
            "Design: Vertical loading for space saving",
            "Features: Quick-spin touchdown button"
        ]
    },
    {
        id: 7,
        nameHe: "דסיקטור (זכוכית בלבד)",
        nameEn: "Desiccator (Glass Only)",
        model: "Glass Desiccator 250mm",
        manufacturer: "Duran / Isolab",
        images: ["images/זכוכית Desiccator.jpeg"],
        status: "available",
        specs: [
            "Material: Heavy-duty borosilicate 3.3 glass",
            "Inner Diameter: 250 mm",
            "Connection: Standard ground stopcock flange",
            "Accessory: Porcelain plate included"
        ]
    },
    {
        id: 8,
        nameHe: "וורטקס ללוחיות מיקרופלט",
        nameEn: "Multi-MicroPlate Vortex",
        model: "Multi-MicroPlate Genie",
        manufacturer: "Scientific Industries",
        images: ["images/Model Multi-MicroPlate Genie.jpeg"],
        status: "available",
        specs: [
            "Speed Range: 500 - 3,000 RPM",
            "Plate Capacity: Holds up to 4 microplates",
            "Orbit: 1.0mm diameter mixing orbit",
            "Modes: Continuous or Touch-on operation"
        ]
    },
    {
        id: 9,
        nameHe: "מכשיר PCR",
        nameEn: "PCR Thermal Cycler",
        model: "MiniAmp Plus Thermal Cycler",
        manufacturer: "Applied Biosystems / Thermo Fisher",
        images: ["images/PCR.jpeg"],
        status: "available",
        specs: [
            "Block Format: 96-well, 0.2 mL",
            "Temperature Zones: VeriFlex Block (3 independent zones)",
            "Interface: 5.7-inch color touchscreen",
            "Ramp Rate: Max block ramp rate 3.5°C/sec"
        ]
    },
    {
        id: 10,
        nameHe: "מערכת אלקטרופורזה",
        nameEn: "Electrophoresis Device",
        model: "E-Gel™ Power Snap Electrophoresis Device",
        manufacturer: "Invitrogen / Thermo Fisher",
        images: ["images/מערכת אלקטרופורזה Invitrogen E-Gel Power Snap.jpeg"],
        status: "available",
        specs: [
            "Integration: Combined power supply & blue light transilluminator",
            "Gel Type: Compatible with E-Gel precast agarose cassettes",
            "Run Time: High-speed separation in 10-15 minutes",
            "View Mode: Real-time amber filter viewing window"
        ]
    },
    {
        id: 11,
        nameHe: "מד pH (ללא אלקטרודות)",
        nameEn: "pH Meter (Without Electrodes)",
        model: "SevenEasy pH",
        manufacturer: "Mettler Toledo",
        images: ["images/מד pH שולחני Mettler Toledo SevenEasy.jpeg"],
        status: "available",
        specs: [
            "Measurement Range: pH -2.00 to 16.00",
            "Resolution: 0.01 pH / 1 mV",
            "Calibration: Up to 3 points with automatic buffer recognition",
            "Interface: Large segment LCD screen"
        ]
    },
    {
        id: 12,
        nameHe: "מאדה סיבובי (אמבט חימום בלבד)",
        nameEn: "Rotovap (Heating Bath Only)",
        model: "Heidolph Hei-VAP",
        manufacturer: "Heidolph",
        images: ["images/rotovap (heat bath only).jpeg"],
        status: "available",
        specs: [
            "Temp Range: 20°C to 210°C (Water/Oil bath)",
            "Controller: Digital temperature display and setpoint dial",
            "Safety: Overheat protection cut-off at 250°C",
            "Volume Capacity: Up to 5 Liters bath volume"
        ]
    },
    {
        id: 13,
        nameHe: "מונה תאים אוטומטי",
        nameEn: "Cell Counter",
        model: "TC20 Automated Cell Counter",
        manufacturer: "Bio-Rad",
        images: ["images/TC20 Automated Cell Counter.jpeg"],
        status: "available",
        specs: [
            "Count Time: <30 seconds",
            "Cell Size Range: 6 to 50 μm diameter",
            "Concentration Range: 5 x 10^4 to 1 x 10^7 cells/mL",
            "Features: Auto-focus and multi-focal plane analysis"
        ]
    },
    {
        id: 14,
        nameHe: "משאבת ואקום דו-דרגתית",
        nameEn: "Two-Stage Rotary Vane Vacuum Pump",
        model: "JB Industries DV-142N-250",
        manufacturer: "JB Industries",
        images: ["images/משאבת ואקום JB Industries Platinum.jpeg"],
        status: "available",
        specs: [
            "Flow Rate: 5.0 CFM (142 L/m)",
            "Vacuum Level: 15 microns ultimate vacuum",
            "Motor: 1/2 HP, 1725 RPM, capacitor start",
            "Oil Capacity: 21 oz (approx. 620 mL)"
        ]
    },
    {
        id: 15,
        nameHe: "מעמד פיפטות מסתובב שולחני",
        nameEn: "Benchtop Carousel Stand",
        model: "Carousel Pipette Stand",
        manufacturer: "BRAND",
        images: ["images/Benchtop Carousel Stand.jpeg"],
        status: "available",
        specs: [
            "Capacity: Holds up to 6 single-channel pipettes",
            "Rotation: 360-degree rotating head",
            "Base: Non-slip heavy circular base",
            "Compatibility: Universal fit for major pipette brands"
        ]
    },
    {
        id: 16,
        nameHe: "הומוגנייזר שולחני",
        nameEn: "Benchtop Homogenizer",
        model: "HOG-020",
        manufacturer: "Benchmark Scientific",
        images: ["images/Benchtop Homogenizer.jpeg"],
        status: "available",
        specs: [
            "Speed Range: 5,000 to 35,000 RPM",
            "Sample Volume: 0.1 mL to 250 mL",
            "Motor: High-efficiency 130W motor",
            "Dispersing Probe: Stainless steel, autoclavable"
        ]
    },
    {
        id: 17,
        nameHe: "מערבל מעבדתי (רוטטור)",
        nameEn: "Lab Rotator",
        model: "Lab Rotator 3D",
        manufacturer: "MRC",
        images: ["images/Rotator.jpeg"],
        status: "available",
        specs: [
            "Speed: Variable 10 to 80 RPM",
            "Motion: Gentle circular 3D tumbling motion",
            "Platform Size: 200 mm x 200 mm non-slip tray",
            "Load Capacity: Up to 3.0 kg"
        ]
    },
    {
        id: 18,
        nameHe: "מכונת קרח",
        nameEn: "Ice Maker",
        model: "XB-10",
        manufacturer: "Biobase",
        images: ["images/מכונת קרח מעבדתית XB-10.jpeg"],
        status: "available",
        specs: [
            "Ice Making Capacity: 10 kg / 24 hours",
            "Ice Storage Capacity: 1.5 kg capacity",
            "Refrigerant: R134a eco-friendly cooling",
            "Design: Compact benchtop layout"
        ]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("equipment-list");
    const searchInput = document.getElementById("search");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let currentFilter = "all";
    let searchQuery = "";

    function renderList() {
        container.innerHTML = "";
        
        const filtered = equipmentData.filter(item => {
            const matchesSearch = item.nameHe.includes(searchQuery) || 
                                  item.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  item.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  item.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
            
            const matchesFilter = currentFilter === "all" || item.status === currentFilter;
            
            return matchesSearch && matchesFilter;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    לא נמצא ציוד התואם לחיפוש שלך.
                </div>
            `;
            return;
        }

        filtered.forEach(item => {
            const card = document.createElement("div");
            card.className = `card ${item.status === 'sold' ? 'sold-card' : ''}`;
            
            const badgeText = item.status === "available" ? "זמין" : "נמכר";
            const badgeClass = item.status === "available" ? "badge-available" : "badge-sold";
            const hasImages = item.images && item.images.length > 0;
            const imagesCount = hasImages ? item.images.length : 0;

            card.innerHTML = `
                <div class="card-header">
                    <span class="status-badge ${badgeClass}">${badgeText}</span>
                    <h3 class="title-he">${item.nameHe}</h3>
                    <h4 class="title-en">${item.nameEn}</h4>
                </div>
                
                <div class="card-body">
                    <!-- Dynamic state machine interactive area -->
                    <div class="interactive-area ${!hasImages ? 'no-image-area' : ''}" 
                         onclick="handleCardTap(event, this)" 
                         data-images="${encodeURIComponent(JSON.stringify(item.images))}" 
                         data-images-count="${imagesCount}"
                         data-view-index="0">
                         
                        ${hasImages ? `
                            <div class="media-side">
                                <!-- Magnify Zoom Button (top left) -->
                                <button type="button" class="zoom-btn" onclick="openZoom(event, '${item.images[0]}')">
                                    <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zm2.5-4h-2v2H9v-2H7V9h2V7h1v2h2v1z"/></svg>
                                </button>
                                
                                <img src="${item.images[0]}" alt="${item.nameEn}" class="device-image">
                                
                                <!-- Dots for multiple images navigation -->
                                ${imagesCount > 1 ? `
                                    <div class="carousel-dots">
                                        ${item.images.map((_, i) => `<span class="dot ${i === 0 ? 'active' : ''}"></span>`).join('')}
                                        <span class="dot dot-specs" title="Specs"></span>
                                    </div>
                                ` : ''}
                                
                                <div class="tap-hint">${imagesCount > 1 ? 'לחץ לתמונה הבאה' : 'לחץ למפרט טכני'}</div>
                            </div>
                        ` : `
                            <!-- Clean CSS/SVG placeholder when image is not available -->
                            <div class="media-side placeholder-side">
                                <svg class="placeholder-icon" viewBox="0 0 24 24">
                                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 16H6c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v12c0 .55-.45 1-1 1zm-4.5-9L11 14l-2-2-3 4h12l-3.5-6z"/>
                                </svg>
                                <span class="placeholder-text">צילום של המכשיר יעלה בקרוב</span>
                                <div class="tap-hint">לחץ למפרט טכני</div>
                            </div>
                        `}
                        
                        <div class="specs-side hidden">
                            <!-- Copy specs button -->
                            <button type="button" class="copy-btn" onclick="copySpecs(event, this)" data-specs="${encodeURIComponent(JSON.stringify({
                                manufacturer: item.manufacturer,
                                model: item.model,
                                specs: item.specs,
                                nameHe: item.nameHe,
                                nameEn: item.nameEn
                            }))}">
                                <svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
                                <span>העתק מפרט</span>
                            </button>
                            
                            <div class="specs-wrapper">
                                <p class="spec-brand"><strong>Manufacturer:</strong> ${item.manufacturer}</p>
                                <p class="spec-model"><strong>Model:</strong> ${item.model}</p>
                                <ul class="spec-list">
                                    ${item.specs.map(spec => `<li>${spec}</li>`).join('')}
                                </ul>
                                
                                ${imagesCount > 1 ? `
                                    <div class="carousel-dots">
                                        ${item.images.map(() => `<span class="dot"></span>`).join('')}
                                        <span class="dot dot-specs active" title="Specs"></span>
                                    </div>
                                ` : ''}
                                
                                <div class="tap-hint back-hint">לחץ לחזרה לתמונה</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // Interactive step/cycle action
    window.handleCardTap = (event, element) => {
        // Prevent action if clicked directly on Zoom button or Copy button
        if (event.target.closest('.zoom-btn') || event.target.closest('.copy-btn')) {
            return;
        }

        const imagesList = JSON.parse(decodeURIComponent(element.getAttribute("data-images")));
        const imagesCount = parseInt(element.getAttribute("data-images-count"));
        let viewIndex = parseInt(element.getAttribute("data-view-index"));

        const mediaSide = element.querySelector(".media-side");
        const specsSide = element.querySelector(".specs-side");
        const deviceImg = element.querySelector(".device-image");
        const tapHint = element.querySelector(".media-side .tap-hint");
        const dots = element.querySelectorAll(".dot");
        const zoomBtn = element.querySelector(".zoom-btn");

        // Increment state index (imagesCount + 1 to account for specs)
        const totalStates = Math.max(imagesCount, 1) + 1;
        viewIndex = (viewIndex + 1) % totalStates;
        element.setAttribute("data-view-index", viewIndex);

        // Update visual state
        if (viewIndex < Math.max(imagesCount, 1)) {
            // It is an image/placeholder view
            mediaSide.classList.remove("hidden");
            specsSide.classList.add("hidden");
            element.classList.remove("flipped");
            
            // Set image source if we have images
            if (imagesCount > 0 && deviceImg) {
                deviceImg.src = imagesList[viewIndex];
                
                // Update zoom button URL targets
                if (zoomBtn) {
                    zoomBtn.setAttribute("onclick", `openZoom(event, '${imagesList[viewIndex]}')`);
                }
                
                if (viewIndex === imagesCount - 1) {
                    tapHint.innerText = "לחץ למפרט טכני";
                } else {
                    tapHint.innerText = "לחץ לתמונה הבאה";
                }
            } else if (tapHint) {
                tapHint.innerText = "לחץ למפרט טכני";
            }
        } else {
            // It is specs view
            mediaSide.classList.add("hidden");
            specsSide.classList.remove("hidden");
            element.classList.add("flipped");
        }

        // Update pagination dot classes
        if (dots.length > 0) {
            dots.forEach((dot, idx) => {
                if (idx === viewIndex) {
                    dot.classList.add("active");
                } else {
                    dot.classList.remove("active");
                }
            });
        }
    };

    // Open fullscreen Zoom Modal
    window.openZoom = (event, imgSrc) => {
        event.stopPropagation(); // Stop tap event propagation to parent card
        const modal = document.getElementById("image-modal");
        const modalImg = document.getElementById("modal-img");
        
        modalImg.src = imgSrc;
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden"; // Disable background scrolling
    };

    // Close Zoom Modal
    window.closeZoomModal = () => {
        const modal = document.getElementById("image-modal");
        modal.classList.add("hidden");
        document.body.style.overflow = ""; // Re-enable background scrolling
    };

    // Copy specifications list to Clipboard
    window.copySpecs = (event, button) => {
        event.stopPropagation(); // Stop card tap trigger
        const data = JSON.parse(decodeURIComponent(button.getAttribute("data-specs")));
        
        const copyText = `מפרט טכני: ${data.nameHe} (${data.nameEn})
יצרן (Manufacturer): ${data.manufacturer}
דגם (Model): ${data.model}
תכונות עיקריות:
${data.specs.map(spec => `- ${spec}`).join('\n')}`;

        navigator.clipboard.writeText(copyText).then(() => {
            // Show toast message
            const toast = document.getElementById("toast");
            toast.classList.remove("hidden");
            toast.classList.add("visible");
            
            setTimeout(() => {
                toast.classList.remove("visible");
                setTimeout(() => toast.classList.add("hidden"), 300);
            }, 2000);
        }).catch(err => {
            console.error("Failed to copy specs: ", err);
        });
    };

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            renderList();
        });
    });

    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderList();
    });

    renderList();
});

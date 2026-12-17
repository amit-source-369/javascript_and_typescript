document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Elements
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const btnMetric = document.getElementById('btn-metric');
    const btnImperial = document.getElementById('btn-imperial');
    const metricInputs = document.getElementById('metric-inputs');
    const imperialInputs = document.getElementById('imperial-inputs');
    const bmiForm = document.getElementById('bmi-form');
    
    // Inputs
    const heightCm = document.getElementById('height-cm');
    const weightKg = document.getElementById('weight-kg');
    const heightFt = document.getElementById('height-ft');
    const heightIn = document.getElementById('height-in');
    const weightLbs = document.getElementById('weight-lbs');
    
    // Results
    const resultSection = document.getElementById('result-section');
    const resultPlaceholder = document.getElementById('result-placeholder');
    const resultContent = document.getElementById('result-content');
    const bmiValElement = document.getElementById('bmi-val');
    const categoryBadge = document.getElementById('category-badge');
    const resultSummary = document.getElementById('result-summary');
    const gaugePointer = document.getElementById('gauge-pointer');
    const idealRange = document.getElementById('ideal-range');
    const ponderalIndex = document.getElementById('ponderal-index');
    
    // Tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    // State variables
    let currentUnit = 'metric'; // or 'imperial'

    // ==========================================
    // 1. Theme Toggle System
    // ==========================================
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const isDark = body.classList.contains('dark-theme');
        setTheme(isDark ? 'light' : 'dark');
    });

    function setTheme(theme) {
        if (theme === 'dark') {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
    }

    // ==========================================
    // 2. Unit Switcher
    // ==========================================
    btnMetric.addEventListener('click', () => switchUnit('metric'));
    btnImperial.addEventListener('click', () => switchUnit('imperial'));

    function switchUnit(unit) {
        if (currentUnit === unit) return;
        currentUnit = unit;
        
        // Toggle buttons active state
        btnMetric.classList.toggle('active', unit === 'metric');
        btnImperial.classList.toggle('active', unit === 'imperial');
        
        // Show/hide input blocks
        metricInputs.classList.toggle('active', unit === 'metric');
        imperialInputs.classList.toggle('active', unit === 'imperial');

        // Clear errors and values when switching to keep it clean
        clearValidationErrors();
        resetInputs();
    }

    function resetInputs() {
        heightCm.value = '';
        weightKg.value = '';
        heightFt.value = '';
        heightIn.value = '';
        weightLbs.value = '';
    }

    // ==========================================
    // 3. Tab Navigation
    // ==========================================
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Toggle active header
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Toggle active pane
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === `tab-${targetTab}`) {
                    pane.classList.add('active');
                }
            });
        });
    });

    // ==========================================
    // 4. Form Validation & Processing
    // ==========================================
    bmiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            calculateAndDisplayBMI();
        }
    });

    function clearValidationErrors() {
        const errorWrappers = document.querySelectorAll('.input-wrapper');
        errorWrappers.forEach(wrap => wrap.classList.remove('error'));
    }

    function validateForm() {
        clearValidationErrors();
        let isValid = true;

        if (currentUnit === 'metric') {
            const h = parseFloat(heightCm.value);
            const w = parseFloat(weightKg.value);

            if (isNaN(h) || h < 50 || h > 250) {
                setError(heightCm);
                isValid = false;
            }
            if (isNaN(w) || w < 10 || w > 300) {
                setError(weightKg);
                isValid = false;
            }
        } else {
            const ft = parseInt(heightFt.value);
            const inch = parseInt(heightIn.value);
            const w = parseFloat(weightLbs.value);

            if (isNaN(ft) || ft < 1 || ft > 8 || isNaN(inch) || inch < 0 || inch > 11) {
                setError(heightFt.parentNode.parentNode); // parent wrapper of double-input
                isValid = false;
            }
            if (isNaN(w) || w < 20 || w > 700) {
                setError(weightLbs);
                isValid = false;
            }
        }

        return isValid;
    }

    function setError(inputElement) {
        // Find closest wrapper and add error class
        const wrapper = inputElement.closest('.input-wrapper');
        if (wrapper) {
            wrapper.classList.add('error');
        }
    }

    // ==========================================
    // 5. Calculate & Render Results
    // ==========================================
    function calculateAndDisplayBMI() {
        let weight, heightMeters, bmi;
        let idealWeightMin, idealWeightMax, weightUnitStr;

        if (currentUnit === 'metric') {
            const heightCmVal = parseFloat(heightCm.value);
            weight = parseFloat(weightKg.value);
            heightMeters = heightCmVal / 100;
            
            bmi = weight / (heightMeters * heightMeters);

            // Ideal weights: normal BMI is 18.5 - 24.9
            idealWeightMin = 18.5 * (heightMeters * heightMeters);
            idealWeightMax = 24.9 * (heightMeters * heightMeters);
            weightUnitStr = 'kg';
        } else {
            const ft = parseInt(heightFt.value);
            const inch = parseInt(heightIn.value);
            const totalInches = (ft * 12) + inch;
            const lbs = parseFloat(weightLbs.value);
            
            heightMeters = totalInches * 0.0254; // converted to meters
            weight = lbs * 0.45359237; // converted to kg
            
            bmi = (lbs / (totalInches * totalInches)) * 703;
            
            // Ideal weights (lbs): 18.5 to 24.9
            idealWeightMin = (18.5 * (totalInches * totalInches)) / 703;
            idealWeightMax = (24.9 * (totalInches * totalInches)) / 703;
            weightUnitStr = 'lbs';
        }

        // Ponderal Index = mass(kg) / height(m)^3
        const pi = weight / Math.pow(heightMeters, 3);

        displayResults(bmi, idealWeightMin, idealWeightMax, weightUnitStr, pi);
    }

    function displayResults(bmi, minIdeal, maxIdeal, unitStr, pi) {
        // Transition card state
        resultSection.classList.remove('placeholder-state');
        resultPlaceholder.classList.add('hidden');
        resultContent.classList.remove('hidden');

        // Dynamic categories details
        let categoryText = '';
        let badgeColor = '';
        let summaryText = '';

        if (bmi < 18.5) {
            categoryText = 'Underweight';
            badgeColor = 'var(--color-uw)';
            summaryText = 'Your weight is below the recommended range for your height. Being underweight can decrease your immune function and energy levels. Consider consulting a health professional for personalized nutritional guidance.';
        } else if (bmi < 25.0) {
            categoryText = 'Normal Weight';
            badgeColor = 'var(--color-nw)';
            summaryText = 'Congratulations! You are in the healthy BMI range. Maintaining a healthy weight lowers the risk of developing heart diseases, diabetes, and other chronic health issues. Keep up the balanced diet and regular exercise!';
        } else if (bmi < 30.0) {
            categoryText = 'Overweight';
            badgeColor = 'var(--color-ow)';
            summaryText = 'Your weight is slightly above the recommended range. Being overweight can increase the risk of high blood pressure and cardiovascular problems. Incorporating more physical activities and dietary adjustments can be beneficial.';
        } else {
            categoryText = 'Obese';
            badgeColor = 'var(--color-ob)';
            summaryText = 'Your weight indicates that you are in the obese category, which is associated with a higher risk of severe health conditions such as type 2 diabetes, heart disease, and joint problems. We recommend consulting a healthcare provider.';
        }

        // 1. Animate BMI Score counting up
        animateScore(bmi);

        // 2. Set Category Badge
        categoryBadge.textContent = categoryText;
        categoryBadge.style.backgroundColor = badgeColor;

        // 3. Set Summary
        resultSummary.textContent = summaryText;

        // 4. Update Visual Gauge Pointer
        // Map BMI 15 -> 0% and BMI 40 -> 100%
        const minVal = 15;
        const maxVal = 40;
        let percentage = ((bmi - minVal) / (maxVal - minVal)) * 100;
        percentage = Math.max(0, Math.min(100, percentage)); // Clamp between 0% and 100%
        gaugePointer.style.left = `${percentage}%`;

        // 5. Update Details Grid
        idealRange.textContent = `${minIdeal.toFixed(1)} ${unitStr} - ${maxIdeal.toFixed(1)} ${unitStr}`;
        ponderalIndex.textContent = `${pi.toFixed(1)} kg/m³`;
    }

    function animateScore(targetBmi) {
        let current = 0;
        const duration = 800; // ms
        const steps = 40;
        const stepTime = duration / steps;
        const increment = targetBmi / steps;
        
        let timer = setInterval(() => {
            current += increment;
            if (current >= targetBmi) {
                current = targetBmi;
                clearInterval(timer);
            }
            bmiValElement.textContent = current.toFixed(1);
        }, stepTime);
    }
});

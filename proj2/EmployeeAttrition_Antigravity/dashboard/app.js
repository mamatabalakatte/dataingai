// Model Parameters (Exported from Logistic Regression Model in Python)
const MODEL_PARAMS = {
    features: [
        "Age", "DailyRate", "DistanceFromHome", "Education", "EnvironmentSatisfaction", 
        "HourlyRate", "JobInvolvement", "JobLevel", "JobSatisfaction", "MonthlyIncome", 
        "MonthlyRate", "NumCompaniesWorked", "PercentSalaryHike", "PerformanceRating", 
        "RelationshipSatisfaction", "StockOptionLevel", "TotalWorkingYears", 
        "TrainingTimesLastYear", "WorkLifeBalance", "YearsAtCompany", "YearsInCurrentRole", 
        "YearsSinceLastPromotion", "YearsWithCurrManager", "BusinessTravel_Travel_Frequently", 
        "BusinessTravel_Travel_Rarely", "Department_Research & Development", "Department_Sales", 
        "EducationField_Life Sciences", "EducationField_Marketing", "EducationField_Medical", 
        "EducationField_Other", "EducationField_Technical Degree", "Gender_Male", 
        "JobRole_Human Resources", "JobRole_Laboratory Technician", "JobRole_Manager", 
        "JobRole_Manufacturing Director", "JobRole_Research Director", "JobRole_Research Scientist", 
        "JobRole_Sales Executive", "JobRole_Sales Representative", "MaritalStatus_Married", 
        "MaritalStatus_Single", "OverTime_Yes"
    ],
    mean: [
        36.998299, 803.991497, 9.357993, 2.906463, 2.716837, 65.5, 2.737245, 2.076531, 2.719388, 
        6544.024660, 14390.239796, 2.693027, 15.239796, 3.157313, 2.738946, 0.790816, 11.364796, 
        2.760204, 2.757653, 7.050170, 4.231293, 2.182823, 4.196429, 0.191327, 0.704082, 0.649660, 
        0.309524, 0.407313, 0.113946, 0.309524, 0.052721, 0.097789, 0.598639, 0.034864, 0.182823, 
        0.070578, 0.096088, 0.053571, 0.187075, 0.232143, 0.051020, 0.459184, 0.317177, 0.289116
    ],
    scale: [
        9.174239, 401.168749, 8.176325, 1.027559, 1.088244, 20.364660, 0.703374, 1.091523, 1.110172, 
        4651.764902, 7189.775566, 2.485020, 3.677517, 0.364096, 1.086738, 0.845426, 7.798074, 
        1.255728, 0.717807, 6.084023, 3.567985, 3.213981, 3.563279, 0.393346, 0.456454, 0.477076, 
        0.462297, 0.491334, 0.317745, 0.462297, 0.223476, 0.297029, 0.490174, 0.183435, 0.386521, 
        0.256119, 0.294712, 0.225170, 0.389972, 0.422200, 0.220039, 0.498331, 0.465377, 0.453352
    ],
    coef: [
        -0.266981, -0.231408, 0.324667, 0.020307, -0.434370, -0.056264, -0.285370, 0.650173, -0.393219, 
        -0.097147, 0.027693, 0.464327, -0.238579, 0.142023, -0.252747, -0.202390, -0.660270, 
        -0.169592, -0.228839, 0.257554, -0.225981, 0.499063, -0.461322, 0.722538, 0.512780, 0.353618, 
        0.470587, -0.512319, -0.257365, -0.452134, -0.389932, -0.128039, 0.153268, 0.376078, 0.810172, 
        0.002952, 0.113565, -0.388326, 0.304777, 0.383788, 0.531090, 0.192813, 0.455366, 0.771095
    ],
    intercept: -0.9618535358906706
};

// Navigation Tab Switching
document.addEventListener("DOMContentLoaded", () => {
    const navItems = document.querySelectorAll(".nav-item");
    const tabSections = document.querySelectorAll(".tab-section");
    const pageTitle = document.getElementById("page-title");
    const pageSubtitle = document.getElementById("page-subtitle");

    const tabHeaders = {
        dashboard: { title: "Executive Dashboard", subtitle: "Proactive Attrition Analytics & Talent Risk Mitigation" },
        predictor: { title: "Talent Risk Predictor", subtitle: "Analyze departure probabilities of individual employees" },
        roi: { title: "Retention ROI Simulator", subtitle: "Estimate the business value of targeted HR interventions" },
        insights: { title: "Machine Learning Model Insights", subtitle: "Unlocking structural attrition drivers and feature weight mappings" }
    };

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetTab = item.getAttribute("data-tab");
            
            // Toggle active menu class
            navItems.forEach(n => n.classList.remove("active"));
            item.classList.add("active");

            // Toggle active tab content
            tabSections.forEach(sec => sec.classList.remove("active"));
            document.getElementById(`tab-${targetTab}`).classList.add("active");

            // Update title
            pageTitle.innerText = tabHeaders[targetTab].title;
            pageSubtitle.innerText = tabHeaders[targetTab].subtitle;
        });
    });

    // Form value synchronization sliders display
    const syncSliders = [
        { id: "age", valId: "val-age", prefix: "", suffix: "" },
        { id: "income", valId: "val-income", prefix: "$", suffix: "", locale: true },
        { id: "tenure", valId: "val-tenure", prefix: "", suffix: " yrs" },
        { id: "satisfaction", valId: "val-satisfaction", prefix: "", suffix: "/4" },
        { id: "wlb", valId: "val-wlb", prefix: "", suffix: "/4" }
    ];

    syncSliders.forEach(sliderInfo => {
        const sliderEl = document.getElementById(sliderInfo.id);
        const valEl = document.getElementById(sliderInfo.valId);
        
        sliderEl.addEventListener("input", (e) => {
            let val = parseFloat(e.target.value);
            if (sliderInfo.locale) {
                valEl.innerText = sliderInfo.prefix + val.toLocaleString() + sliderInfo.suffix;
            } else {
                valEl.innerText = sliderInfo.prefix + val + sliderInfo.suffix;
            }
        });
    });

    // ROI Simulator Sliders sync
    const roiSliders = [
        { id: "roi-org-size", valId: "val-roi-org-size", isRate: false },
        { id: "roi-avg-salary", valId: "val-roi-avg-salary", isRate: false, locale: true },
        { id: "roi-exit-rate", valId: "val-roi-exit-rate", isRate: true }
    ];

    roiSliders.forEach(sliderInfo => {
        const sliderEl = document.getElementById(sliderInfo.id);
        const valEl = document.getElementById(sliderInfo.valId);
        
        sliderEl.addEventListener("input", (e) => {
            let val = parseFloat(e.target.value);
            if (sliderInfo.locale) {
                valEl.innerText = val.toLocaleString();
            } else {
                valEl.innerText = val;
            }
            // Trigger ROI update
            updateRoi();
        });
    });

    // Interactive Attrition Prediction Action
    const predictBtn = document.getElementById("btn-predict");
    predictBtn.addEventListener("click", runPrediction);

    // Initial run for ROI
    updateRoi();
});

// Model Prediction Logic (JavaScript equivalent of Python inference pipeline)
function runPrediction() {
    // Collect Inputs
    const age = parseInt(document.getElementById("age").value);
    const income = parseInt(document.getElementById("income").value);
    const tenure = parseInt(document.getElementById("tenure").value);
    const satisfaction = parseInt(document.getElementById("satisfaction").value);
    const wlb = parseInt(document.getElementById("wlb").value);
    const overtime = document.getElementById("overtime").value;
    const travel = document.getElementById("travel").value;
    const marital = document.getElementById("marital").value;
    const role = document.getElementById("role").value;

    // Derived Variables matching dataset correlations
    let jobLevel = 2;
    if (role === "Sales Representative" || role === "Laboratory Technician" || role === "Research Scientist") {
        jobLevel = 1;
    } else if (role === "Manager") {
        jobLevel = 4;
    } else if (role === "Research Director") {
        jobLevel = 5;
    }

    let stockLevel = 0;
    if (marital === "Married" || marital === "Divorced") {
        stockLevel = 1;
    }

    const totalWorkingYears = Math.max(tenure + 2, age - 20);
    const yearsInRole = Math.floor(tenure * 0.6);
    const yearsSincePromotion = Math.floor(tenure * 0.3);
    const yearsWithManager = Math.floor(tenure * 0.6);

    // Construct Input Dict
    const inputDict = {};
    // Init all features to 0
    MODEL_PARAMS.features.forEach(f => {
        inputDict[f] = 0;
    });

    // Numerical variables
    inputDict["Age"] = age;
    inputDict["DailyRate"] = 803.99; // Mean
    inputDict["DistanceFromHome"] = 9.36; // Mean
    inputDict["Education"] = 2.91; // Mean
    inputDict["EnvironmentSatisfaction"] = satisfaction; // Mapping satisfaction directly as indicator
    inputDict["HourlyRate"] = 65.5; // Mean
    inputDict["JobInvolvement"] = 2.74; // Mean
    inputDict["JobLevel"] = jobLevel;
    inputDict["JobSatisfaction"] = satisfaction;
    inputDict["MonthlyIncome"] = income;
    inputDict["MonthlyRate"] = 14390.24; // Mean
    inputDict["NumCompaniesWorked"] = 2.69; // Mean
    inputDict["PercentSalaryHike"] = 15.24; // Mean
    inputDict["PerformanceRating"] = 3.16; // Mean
    inputDict["RelationshipSatisfaction"] = 2.74; // Mean
    inputDict["StockOptionLevel"] = stockLevel;
    inputDict["TotalWorkingYears"] = totalWorkingYears;
    inputDict["TrainingTimesLastYear"] = 2.76; // Mean
    inputDict["WorkLifeBalance"] = wlb;
    inputDict["YearsAtCompany"] = tenure;
    inputDict["YearsInCurrentRole"] = yearsInRole;
    inputDict["YearsSinceLastPromotion"] = yearsSincePromotion;
    inputDict["YearsWithCurrManager"] = yearsWithManager;

    // One-hot categories
    if (travel === "Travel_Frequently") inputDict["BusinessTravel_Travel_Frequently"] = 1;
    if (travel === "Travel_Rarely") inputDict["BusinessTravel_Travel_Rarely"] = 1;
    
    // Department mapping
    if (role === "Sales Representative" || role === "Sales Executive") {
        inputDict["Department_Sales"] = 1;
    } else if (role !== "Human Resources") {
        inputDict["Department_Research & Development"] = 1;
    }

    // Role mapping
    if (role === "Human Resources") inputDict["JobRole_Human Resources"] = 1;
    if (role === "Laboratory Technician") inputDict["JobRole_Laboratory Technician"] = 1;
    if (role === "Manager") inputDict["JobRole_Manager"] = 1;
    if (role === "Manufacturing Director") inputDict["JobRole_Manufacturing Director"] = 1;
    if (role === "Research Director") inputDict["JobRole_Research Director"] = 1;
    if (role === "Research Scientist") inputDict["JobRole_Research Scientist"] = 1;
    if (role === "Sales Executive") inputDict["JobRole_Sales Executive"] = 1;
    if (role === "Sales Representative") inputDict["JobRole_Sales Representative"] = 1;

    // Marital mapping
    if (marital === "Married") inputDict["MaritalStatus_Married"] = 1;
    if (marital === "Single") inputDict["MaritalStatus_Single"] = 1;

    // Overtime
    if (overtime === "Yes") inputDict["OverTime_Yes"] = 1;

    // Standard Scale & Dot Product
    let z = MODEL_PARAMS.intercept;
    for (let i = 0; i < MODEL_PARAMS.features.length; i++) {
        const feat = MODEL_PARAMS.features[i];
        const val = inputDict[feat];
        const scaledVal = (val - MODEL_PARAMS.mean[i]) / MODEL_PARAMS.scale[i];
        z += scaledVal * MODEL_PARAMS.coef[i];
    }

    // Sigmoid function
    const prob = 1 / (1 + Math.exp(-z));
    const probPct = Math.round(prob * 100);

    // Update UI elements
    const placeholder = document.getElementById("result-placeholder");
    const display = document.getElementById("result-display");
    
    placeholder.classList.add("hidden");
    display.classList.remove("hidden");

    // Display Percent
    document.getElementById("risk-pct").innerText = `${probPct}%`;

    // Radial Progress Ring animation
    const circle = document.getElementById("progress-circle");
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    
    const offset = circumference - (prob * circumference);
    circle.style.strokeDashoffset = offset;

    // Risk badge styling
    const badge = document.getElementById("risk-badge");
    const recText = document.getElementById("risk-rec-text");
    
    badge.className = "risk-badge";
    
    if (prob < 0.35) {
        badge.classList.add("bg-teal");
        badge.style.backgroundColor = "#0D9488"; // Teal
        badge.innerText = "Low Departure Risk";
        recText.innerHTML = "This employee shows high stability and strong alignment with their role. Maintain standard workload management and regular growth conversations.";
        circle.setAttribute("stroke", "#0D9488");
    } else if (prob < 0.65) {
        badge.classList.add("bg-orange");
        badge.style.backgroundColor = "#D97706"; // Orange/Amber
        badge.innerText = "Moderate Exit Threat";
        recText.innerHTML = "<b>Action Suggested:</b> Proactively engage the employee. Check for early signs of burnout from overtime or business travel. Ensure career milestones are transparent.";
        circle.setAttribute("stroke", "#D97706");
    } else {
        badge.classList.add("bg-rose");
        badge.style.backgroundColor = "#E11D48"; // Rose
        badge.innerText = "High Risk (Critical)";
        recText.innerHTML = "<b>Immediate Intervention Needed:</b> Prioritize a retention conversation. Address workload and excessive overtime immediately. Check alignment of current salary against market rate, and consider reducing business travel demands.";
        circle.setAttribute("stroke", "#E11D48");
    }
}

// ROI Calculation Update
function updateRoi() {
    const size = parseInt(document.getElementById("roi-org-size").value);
    const salary = parseInt(document.getElementById("roi-avg-salary").value);
    const exitRate = parseFloat(document.getElementById("roi-exit-rate").value);

    // Baseline calculation: replacement cost is 1.5x annual salary
    const annualSalary = salary * 12;
    const replacementCost = annualSalary * 1.5;
    
    const historicalExits = Math.round(size * (exitRate / 100));
    const baselineLoss = historicalExits * replacementCost;

    // Savings: model flags 60% of exits, HR retains 30% of those
    const flagged = historicalExits * 0.60;
    const retained = Math.round(flagged * 0.30);
    const annualSavings = retained * replacementCost;

    // Update UI text
    document.getElementById("roi-exits").innerText = historicalExits.toLocaleString() + " / yr";
    document.getElementById("roi-loss").innerText = "$" + formatCurrency(baselineLoss);
    document.getElementById("roi-savings").innerText = "$" + formatCurrency(annualSavings);
}

// Currency Formatter Utility
function formatCurrency(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + "M";
    }
    return Math.round(num).toLocaleString();
}

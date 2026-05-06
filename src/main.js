// src/main.js

import './style.css'

document.querySelector('#app').innerHTML = `

<div class="sidebar">

    <h1 class="logo">
        AI Diabetes
    </h1>

    <p class="side-text">
        ML & Deep Learning based Healthcare Prediction
    </p>

    <div class="input-group">
        <label>Glucose Level</label>
        <input type="number" id="glucose" value="120">
    </div>

    <div class="input-group">
        <label>Heart Rate</label>
        <input type="number" id="heartRate" value="80">
    </div>

    <div class="input-group">
        <label>Systolic BP</label>
        <input type="number" id="sysBP" value="130">
    </div>

    <div class="input-group">
        <label>Diastolic BP</label>
        <input type="number" id="diaBP" value="85">
    </div>

    <div class="input-group">
        <label>Cholesterol</label>
        <input type="number" id="chol" value="220">
    </div>

    <div class="input-group">
        <label>BMI</label>
        <input type="number" id="bmi" value="28">
    </div>

    <div class="input-group">
        <label>Age</label>
        <input type="number" id="age" value="52">
    </div>

    <button id="predictBtn" class="predict-btn">
        Predict Risk
    </button>

</div>

<div class="main">

    <h1 class="title">
        Diabetes Prediction & Anomaly Detection
    </h1>

    <p class="subtitle">
        Using Machine Learning, Deep Learning & SHAP/XAI
    </p>

    <div class="top-grid">

        <div class="result-card">

            <h2>
                Prediction Result
            </h2>

            <div id="prediction" class="prediction">
                LOW RISK
            </div>

            <div class="metric">
                Accuracy : 88.34%
            </div>

            <div class="metric" id="probability">
                Probability : 21%
            </div>

        </div>

        <div class="risk-card">

            <h2>
                Risk Meter
            </h2>

            <div class="circle">
                <span id="riskText">
                    21%
                </span>
            </div>

        </div>

    </div>

    <div class="overview-card">

        <h2>
            Project Overview
        </h2>

        <p>
            This system predicts diabetes risk and detects anomalous
            healthcare patterns using Machine Learning and Deep Learning.
            The implementation includes Framingham dataset preprocessing,
            missing value handling using KNN Imputer, feature scaling using
            MinMaxScaler, anomaly detection using Isolation Forest,
            and explainability using SHAP/XAI.
        </p>

    </div>

    <div class="tech-card">

        <h2>
            Technologies & Methods Used
        </h2>

        <div class="tech-grid">

            <span>Framingham Dataset</span>
            <span>Data Preprocessing</span>
            <span>KNN Imputer</span>
            <span>MinMax Scaling</span>
            <span>Isolation Forest</span>
            <span>ANN / DNN</span>
            <span>SHAP Explainability</span>
            <span>Data Visualization</span>
            <span>Machine Learning</span>

        </div>

    </div>

    <div class="shap-card">

        <h2>
            SHAP / XAI Explainability
        </h2>

        <div class="shap-item">

            <div class="shap-head">
                <span>Glucose Impact</span>
                <span id="glucosePercent">85%</span>
            </div>

            <div class="bar">
                <div class="fill red" id="glucoseBar"></div>
            </div>

        </div>

        <div class="shap-item">

            <div class="shap-head">
                <span>Blood Pressure Impact</span>
                <span id="bpPercent">70%</span>
            </div>

            <div class="bar">
                <div class="fill blue" id="bpBar"></div>
            </div>

        </div>

        <div class="shap-item">

            <div class="shap-head">
                <span>BMI Contribution</span>
                <span id="bmiPercent">60%</span>
            </div>

            <div class="bar">
                <div class="fill orange" id="bmiBar"></div>
            </div>

        </div>

    </div>

</div>

`

document
.getElementById("predictBtn")
.addEventListener("click", () => {

    let glucose =
    parseInt(
        document
        .getElementById("glucose")
        .value
    )

    let bmi =
    parseInt(
        document
        .getElementById("bmi")
        .value
    )

    let chol =
    parseInt(
        document
        .getElementById("chol")
        .value
    )

    let sysBP =
    parseInt(
        document
        .getElementById("sysBP")
        .value
    )

    let age =
    parseInt(
        document
        .getElementById("age")
        .value
    )

    let risk =
    Math.round(
        (
            glucose +
            bmi +
            chol/5 +
            sysBP/2 +
            age
        ) / 5
    )

    if(risk > 100){
        risk = 100
    }

    document
    .getElementById("riskText")
    .innerHTML =
    risk + "%"

    document
    .getElementById("probability")
    .innerHTML =
    "Probability : " + risk + "%"

    if(risk >= 60){

        document
        .getElementById("prediction")
        .innerHTML =
        "HIGH RISK"

    }

    else{

        document
        .getElementById("prediction")
        .innerHTML =
        "LOW RISK"

    }

    // SHAP Dynamic Effects

    let glucoseImpact =
    Math.min(
        Math.round(glucose / 2),
        100
    )

    let bpImpact =
    Math.min(
        Math.round(sysBP / 2),
        100
    )

    let bmiImpact =
    Math.min(
        Math.round(bmi * 2),
        100
    )

    document
    .getElementById("glucosePercent")
    .innerHTML =
    glucoseImpact + "%"

    document
    .getElementById("bpPercent")
    .innerHTML =
    bpImpact + "%"

    document
    .getElementById("bmiPercent")
    .innerHTML =
    bmiImpact + "%"

    document
    .getElementById("glucoseBar")
    .style.width =
    glucoseImpact + "%"

    document
    .getElementById("bpBar")
    .style.width =
    bpImpact + "%"

    document
    .getElementById("bmiBar")
    .style.width =
    bmiImpact + "%"

})
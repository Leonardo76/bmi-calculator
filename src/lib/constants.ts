// ========================================
// BMI Label Strings
// ========================================
export const SEVERE_THINNESS    = "Severe Thinness"   as const;
export const MODERATE_THINNESS  = "Moderate Thinness" as const;
export const MILD_THINNESS      = "Mild Thinness"     as const;
export const NORMAL             = "Normal"             as const;
export const OVERWEIGHT         = "Overweight"         as const;
export const OBESE_CLASS_I      = "Obese Class I"      as const;
export const OBESE_CLASS_II     = "Obese Class II"     as const;
export const OBESE_CLASS_III    = "Obese Class III"    as const;

// ========================================
// BMI Labels Object
// ========================================
export const BMI_LABELS = {
    SevereThinness:   SEVERE_THINNESS,
    ModerateThinness: MODERATE_THINNESS,
    MildThinness:     MILD_THINNESS,
    Normal:           NORMAL,
    Overweight:       OVERWEIGHT,
    ObeseClassI:      OBESE_CLASS_I,
    ObeseClassII:     OBESE_CLASS_II,
    ObeseClassIII:    OBESE_CLASS_III,
} as const;

// ========================================
// BMI Classification Display Labels
// ========================================
export const BMI_CLASSIFICATION_DISPLAY_LABELS = {
    [SEVERE_THINNESS]:   "severely underweight",
    [MODERATE_THINNESS]: "moderately underweight",
    [MILD_THINNESS]:     "mildly underweight",
    [NORMAL]:            "a healthy weight",
    [OVERWEIGHT]:        "overweight",
    [OBESE_CLASS_I]:     "Obese Class I",
    [OBESE_CLASS_II]:    "Obese Class II",
    [OBESE_CLASS_III]:   "Obese Class III",
} as const;

// ========================================
// BMI Classifications with Ranges
// ========================================
export const BMI_CLASSIFICATIONS = [
    { label: SEVERE_THINNESS,   range: "< 16",      max: 16       },
    { label: MODERATE_THINNESS, range: "16 - 17",   max: 17       },
    { label: MILD_THINNESS,     range: "17 - 18.5", max: 18.5     },
    { label: NORMAL,            range: "18.5 - 25", max: 25       },
    { label: OVERWEIGHT,        range: "25 - 30",   max: 30       },
    { label: OBESE_CLASS_I,     range: "30 - 35",   max: 35       },
    { label: OBESE_CLASS_II,    range: "35 - 40",   max: 40       },
    { label: OBESE_CLASS_III,   range: "> 40",      max: Infinity },
] as const;

// ========================================
// BMI Classification Messages
// ========================================
export const BMI_CLASSIFICATION_MESSAGES = {
    [SEVERE_THINNESS]:
        "A BMI below 16 is considered 'severely underweight'. This may increase the risk of nutritional deficiencies and other health issues. Consider speaking with a healthcare professional about a safe plan to improve nutrition and overall wellbeing.",
    [MODERATE_THINNESS]:
        "A BMI range of 16 to 16.9 is considered 'moderately underweight'. It may be helpful to focus on balanced meals, adequate calories, and medical guidance if needed.",
    [MILD_THINNESS]:
        "A BMI range of 17 to 18.4 is considered 'mildly underweight'. A nutritious diet and regular monitoring may help you reach a healthier range.",
    [NORMAL]:
        "A BMI range of 18.5 to 24.9 is considered a 'healthy weight'. Maintaining a healthy weight may lower your chances of experiencing health issues later on, such as obesity and type 2 diabetes. Aim for a nutritious diet with reduced fat and sugar content, incorporating ample fruits and vegetables. Additionally, strive for regular physical activity, ideally about 30 minutes daily for five days a week.",
    [OVERWEIGHT]:
        "A BMI range of 25 to 29.9 is considered 'overweight'. A gradual improvement in diet and activity levels may help reduce health risks over time.",
    [OBESE_CLASS_I]:
        "A BMI range of 30 to 34.9 is considered 'obese Class I'. It may be beneficial to seek support for weight management through diet, exercise, and medical advice.",
    [OBESE_CLASS_II]:
        "A BMI range of 35 to 39.9 is considered 'obese Class II'. Consider discussing weight management options with a healthcare professional.",
    [OBESE_CLASS_III]:
        "A BMI above 40 is considered 'obese Class III'. Professional medical support is strongly recommended for weight management and overall health.",
} as const;

// ========================================
// Templates
// ========================================
export const BMI_IDEAL_WEIGHT_MESSAGE_TEMPLATE =
    "Your BMI suggests you're a {classification}. Your ideal weight is between {minWeight} - {maxWeight}.";

// Copied unchanged from "FORKYA_Website finalll.html" (shared 2026-12-08), <script id="forkya-data">.
// main.js reads it. Replace this file as a whole when a newer version of that page arrives.
window.FORKYA_DATA = {
  "meta": {
    "version": "2.0.0-site",
    "dataStatusNote": "Recipe quantities (grams, as served) for STANDARD, FAT_LOSS and MUSCLE_GAIN are DRAFT values: the standard recipe was derived to match FORKYA's menu nutrition estimates using typical USDA ingredient values; Fat Loss and Muscle Gain apply the kitchen rules in 'profiles'. Nutrition is calculated from quantities x ingredientNutritionPer100g. Confirm by chef trial and nutritionist sign-off."
  },
  "brand": {
    "name": "FORKYA",
    "tagline": "Eat Clean. Live Well.",
    "whatsappE164": "917012169990",
    "phoneDisplay": "+91 70121 69990",
    "instagram": "@forkya.in",
    "instagramUrl": "https://www.instagram.com/forkya.in/",
    "website": "www.forkya.in",
    "websiteUrl": "https://www.forkya.in",
    "location": "Kochi, Kerala, India",
    "message": "Making healthy eating accessible to everyone.",
    "promise": "Premium ingredients. Balanced nutrition. Made accessible.",
    "intro": "Balanced bowls built from premium ingredients: carefully selected chicken and rice, fresh and exotic vegetables, and combinations planned with nutrition in mind. Great taste, honest prices."
  },
  "plans": {
    "weekly": {
      "id": "weekly",
      "label": "Weekly Plan",
      "weeks": 1,
      "daysPerWeek": 5,
      "deliveryDays": [
        "MON",
        "TUE",
        "WED",
        "THU",
        "FRI"
      ],
      "discountPercent": 0,
      "days": 5
    },
    "monthly": {
      "id": "monthly",
      "label": "Monthly Plan",
      "weeks": 4,
      "daysPerWeek": 5,
      "deliveryDays": [
        "MON",
        "TUE",
        "WED",
        "THU",
        "FRI"
      ],
      "discountPercent": 0,
      "days": 20
    }
  },
  "pricing": {
    "currency": "INR",
    "discountsEnabled": false,
    "startingPriceNote": "Starting price = lowest current price (Garden Glow, ₹139) × number of meals. Not a fixed subscription price; the final total depends on the meals selected.",
    "orderLeadDays": 2,
    "mrpMarkup": 30,
    "priceNote": "MRP is the price before discount. You pay the current price shown in bold."
  },
  "profiles": {
    "BALANCED": {
      "label": "Standard",
      "summary": "Our regular menu recipe: standard ingredients, weight and nutrition.",
      "rules": [
        "Use the existing standard recipe.",
        "Keep the current meal structure and portions."
      ],
      "tagline": "The classic FORKYA bowl"
    },
    "FAT_LOSS": {
      "label": "Fat Loss",
      "summary": "Less rice, more vegetables, protein kept up, oils and sauces measured.",
      "rules": [
        "Reduce the rice / grain / pasta portion.",
        "Increase fibre-rich vegetables where practical.",
        "Keep protein at least at the standard level.",
        "Measure sauces, dressings, butter and added oils."
      ],
      "quantityRules": "Grain ~-45%, sweet corn -40%, chickpeas -25% in grain-free salads; chicken/egg white/tofu ~+15% (tofu +50% in Garden Glow); whole egg halved & replaced by whites; vegetables +75% bowls / +25% salads; sauces -40%, oil & butter -50%, olives -40%.",
      "tagline": "Lighter bowl, same protein"
    },
    "MUSCLE_GAIN": {
      "label": "Muscle Gain",
      "summary": "About 50% more chicken, egg white or tofu and a larger grain portion.",
      "rules": [
        "Increase the chicken / egg / tofu / chickpea protein portion.",
        "Adjust the rice / grain portion to provide suitable energy.",
        "Keep vegetables and fibre at the standard level or higher.",
        "Keep fats balanced; do not add extra sauce for energy."
      ],
      "quantityRules": "Chicken/egg white/tofu ~+50%; grain and chickpeas/sprouts ~+25%; vegetables, sauces and oil unchanged.",
      "tagline": "Bigger protein, more energy"
    },
    "LEAN_PROTEIN": {
      "label": "Lean Protein",
      "tagline": "Moderate calories, more protein",
      "summary": "About the same calories as Standard, with extra protein and a little less rice.",
      "rules": [
        "Increase chicken / egg white / tofu by about 30%.",
        "Reduce rice / quinoa / pasta by about 20%.",
        "Add about 20% more vegetables.",
        "Use about 20% less sauce and oil."
      ],
      "quantityRules": "Protein ~+30%; grain and sweet corn ~-20%; vegetables ~+20%; sauces, oil, olives ~-20%."
    }
  },
  "ingredients": {
    "chicken": {
      "name": "Chicken",
      "group": "MEAT",
      "allergens": [],
      "verified": false
    },
    "egg_whole": {
      "name": "Whole eggs",
      "group": "EGG",
      "allergens": [
        "EGG"
      ],
      "verified": false
    },
    "egg_white": {
      "name": "Egg whites",
      "group": "EGG",
      "allergens": [
        "EGG"
      ],
      "verified": false
    },
    "rice": {
      "name": "Rice",
      "group": "GRAIN",
      "allergens": [],
      "verified": false
    },
    "quinoa": {
      "name": "Quinoa",
      "group": "GRAIN",
      "allergens": [],
      "verified": false
    },
    "spaghetti": {
      "name": "Spaghetti",
      "group": "GRAIN",
      "allergens": [
        "GLUTEN"
      ],
      "verified": false,
      "note": "Assumed wheat pasta (contains gluten). Confirm brand and composition."
    },
    "chickpeas": {
      "name": "Chickpeas",
      "group": "LEGUME",
      "allergens": [],
      "verified": false
    },
    "sprouts": {
      "name": "Sprouts",
      "group": "LEGUME",
      "allergens": [],
      "verified": false,
      "note": "Sprout type not specified (photo suggests mung bean). Confirm."
    },
    "tofu": {
      "name": "Tofu",
      "group": "SOY",
      "allergens": [
        "SOY"
      ],
      "verified": false
    },
    "greek_yoghurt_basil_sauce": {
      "name": "Greek yoghurt basil sauce",
      "group": "SAUCE",
      "allergens": [
        "MILK"
      ],
      "verified": false,
      "note": "Full sauce recipe not supplied."
    },
    "yoghurt_dressing": {
      "name": "Yoghurt dressing",
      "group": "SAUCE",
      "allergens": [
        "MILK"
      ],
      "verified": false,
      "note": "Full dressing recipe not supplied."
    },
    "garlic_butter": {
      "name": "Garlic butter",
      "group": "SAUCE",
      "allergens": [
        "MILK"
      ],
      "verified": false
    },
    "garlic": {
      "name": "Garlic",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "broccoli": {
      "name": "Broccoli",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "zucchini": {
      "name": "Zucchini",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "mushrooms": {
      "name": "Mushrooms",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "capsicum": {
      "name": "Capsicum / bell peppers",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "onion": {
      "name": "Onion",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "cucumber": {
      "name": "Cucumber",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "olives": {
      "name": "Olives",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "corn": {
      "name": "Corn",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "baby_corn": {
      "name": "Baby corn",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "lettuce": {
      "name": "Lettuce",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "red_cabbage": {
      "name": "Red cabbage",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "carrot": {
      "name": "Carrot",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "gherkins": {
      "name": "Gherkins",
      "group": "VEG",
      "allergens": [],
      "verified": false
    },
    "herbs": {
      "name": "Herbs",
      "group": "SEASONING",
      "allergens": [],
      "verified": false
    },
    "pepper_seasoning": {
      "name": "Pepper seasoning",
      "group": "SEASONING",
      "allergens": [],
      "verified": false,
      "note": "Seasoning recipe not supplied."
    },
    "fajita_seasoning": {
      "name": "Fajita seasoning",
      "group": "SEASONING",
      "allergens": [],
      "verified": false,
      "note": "Seasoning blend not supplied."
    },
    "fresh_vegetables": {
      "name": "Fresh vegetables (unspecified)",
      "group": "VEG_MIX",
      "allergens": [],
      "verified": false,
      "note": "Menu says 'fresh vegetables' without listing them. Composition must be confirmed for allergen filtering."
    },
    "cooking_oil": {
      "name": "Cooking oil",
      "group": "FAT",
      "allergens": [],
      "verified": false,
      "note": "Not in menu text; added for calculation. Confirm oil type and amount."
    }
  },
  "ingredientNutritionPer100g": {
    "_note": "Per 100 g as served. Typical values (USDA FoodData Central SR Legacy unless noted). Replace with FORKYA-verified values.",
    "chicken": {
      "kcal": 165,
      "protein": 31.0,
      "carbs": 0.0,
      "fat": 3.6,
      "fibre": 0.0,
      "basis": "cooked, skinless breast",
      "source": "USDA SR 171477 chicken breast, roasted"
    },
    "egg_whole": {
      "kcal": 155,
      "protein": 12.6,
      "carbs": 1.1,
      "fat": 10.6,
      "fibre": 0.0,
      "basis": "hard-boiled",
      "source": "USDA SR 173424 egg, whole, hard-boiled"
    },
    "egg_white": {
      "kcal": 52,
      "protein": 10.9,
      "carbs": 0.7,
      "fat": 0.2,
      "fibre": 0.0,
      "basis": "cooked",
      "source": "USDA SR 172183 egg white"
    },
    "rice": {
      "kcal": 130,
      "protein": 2.7,
      "carbs": 28.2,
      "fat": 0.3,
      "fibre": 0.4,
      "basis": "cooked white rice",
      "source": "USDA SR 168878 rice, white, cooked"
    },
    "quinoa": {
      "kcal": 120,
      "protein": 4.4,
      "carbs": 21.3,
      "fat": 1.9,
      "fibre": 2.8,
      "basis": "cooked",
      "source": "USDA SR 168917 quinoa, cooked"
    },
    "spaghetti": {
      "kcal": 158,
      "protein": 5.8,
      "carbs": 30.9,
      "fat": 0.9,
      "fibre": 1.8,
      "basis": "cooked",
      "source": "USDA SR 169737 spaghetti, cooked"
    },
    "chickpeas": {
      "kcal": 164,
      "protein": 8.9,
      "carbs": 27.4,
      "fat": 2.6,
      "fibre": 7.6,
      "basis": "boiled",
      "source": "USDA SR 173757 chickpeas, boiled"
    },
    "sprouts": {
      "kcal": 105,
      "protein": 7.0,
      "carbs": 19.2,
      "fat": 0.4,
      "fibre": 7.6,
      "basis": "sprouted whole moong, steamed",
      "source": "USDA SR 175223 mung beans, boiled (proxy)"
    },
    "tofu": {
      "kcal": 144,
      "protein": 17.3,
      "carbs": 2.8,
      "fat": 8.7,
      "fibre": 2.3,
      "basis": "firm",
      "source": "USDA SR 172475 tofu, firm"
    },
    "greek_yoghurt_basil_sauce": {
      "kcal": 73,
      "protein": 9.9,
      "carbs": 3.9,
      "fat": 1.9,
      "fibre": 0.0,
      "basis": "low-fat Greek yoghurt base",
      "source": "USDA SR 170894 Greek yoghurt, low-fat (proxy)"
    },
    "yoghurt_dressing": {
      "kcal": 61,
      "protein": 3.5,
      "carbs": 4.7,
      "fat": 3.3,
      "fibre": 0.0,
      "basis": "plain curd base",
      "source": "USDA SR 171284 yoghurt, plain, whole milk (proxy)"
    },
    "garlic_butter": {
      "kcal": 717,
      "protein": 0.9,
      "carbs": 0.1,
      "fat": 81.1,
      "fibre": 0.0,
      "basis": "butter",
      "source": "USDA SR 173410 butter, salted"
    },
    "garlic": {
      "kcal": 149,
      "protein": 6.4,
      "carbs": 33.1,
      "fat": 0.5,
      "fibre": 2.1,
      "basis": "raw",
      "source": "USDA SR 169230 garlic"
    },
    "broccoli": {
      "kcal": 35,
      "protein": 2.4,
      "carbs": 7.2,
      "fat": 0.4,
      "fibre": 3.3,
      "basis": "boiled",
      "source": "USDA SR 169967 broccoli, cooked"
    },
    "zucchini": {
      "kcal": 15,
      "protein": 1.1,
      "carbs": 2.7,
      "fat": 0.4,
      "fibre": 1.0,
      "basis": "cooked",
      "source": "USDA SR 169292 zucchini, cooked"
    },
    "mushrooms": {
      "kcal": 28,
      "protein": 2.2,
      "carbs": 5.3,
      "fat": 0.5,
      "fibre": 2.2,
      "basis": "cooked",
      "source": "USDA SR 169255 mushrooms, cooked"
    },
    "capsicum": {
      "kcal": 26,
      "protein": 1.0,
      "carbs": 6.0,
      "fat": 0.3,
      "fibre": 2.1,
      "basis": "raw/sauteed",
      "source": "USDA SR 170108 red bell pepper"
    },
    "onion": {
      "kcal": 40,
      "protein": 1.1,
      "carbs": 9.3,
      "fat": 0.1,
      "fibre": 1.7,
      "basis": "raw",
      "source": "USDA SR 170000 onion"
    },
    "cucumber": {
      "kcal": 15,
      "protein": 0.7,
      "carbs": 3.6,
      "fat": 0.1,
      "fibre": 0.5,
      "basis": "raw",
      "source": "USDA SR 168409 cucumber"
    },
    "olives": {
      "kcal": 115,
      "protein": 0.8,
      "carbs": 6.3,
      "fat": 10.7,
      "fibre": 3.2,
      "basis": "black, canned",
      "source": "USDA SR 169094 olives, ripe, canned"
    },
    "corn": {
      "kcal": 96,
      "protein": 3.4,
      "carbs": 21.0,
      "fat": 1.5,
      "fibre": 2.4,
      "basis": "sweet corn, cooked",
      "source": "USDA SR 169999 sweet corn, cooked"
    },
    "baby_corn": {
      "kcal": 26,
      "protein": 2.0,
      "carbs": 5.0,
      "fat": 0.2,
      "fibre": 2.0,
      "basis": "canned/blanched",
      "source": "Typical label value (verify with supplier)"
    },
    "lettuce": {
      "kcal": 17,
      "protein": 1.2,
      "carbs": 3.3,
      "fat": 0.3,
      "fibre": 2.1,
      "basis": "raw",
      "source": "USDA SR 169247 lettuce, romaine"
    },
    "red_cabbage": {
      "kcal": 31,
      "protein": 1.4,
      "carbs": 7.4,
      "fat": 0.2,
      "fibre": 2.1,
      "basis": "raw",
      "source": "USDA SR 169977 red cabbage"
    },
    "carrot": {
      "kcal": 41,
      "protein": 0.9,
      "carbs": 9.6,
      "fat": 0.2,
      "fibre": 2.8,
      "basis": "raw",
      "source": "USDA SR 170393 carrot"
    },
    "gherkins": {
      "kcal": 12,
      "protein": 0.5,
      "carbs": 2.4,
      "fat": 0.2,
      "fibre": 1.0,
      "basis": "pickled",
      "source": "USDA SR 169383 pickles, dill"
    },
    "herbs": {
      "kcal": 36,
      "protein": 3.0,
      "carbs": 6.3,
      "fat": 0.8,
      "fibre": 3.3,
      "basis": "fresh parsley",
      "source": "USDA SR 170416 parsley"
    },
    "pepper_seasoning": {
      "kcal": 251,
      "protein": 10.4,
      "carbs": 64.0,
      "fat": 3.3,
      "fibre": 25.3,
      "basis": "ground black pepper",
      "source": "USDA SR 170931 black pepper"
    },
    "fajita_seasoning": {
      "kcal": 300,
      "protein": 10.0,
      "carbs": 55.0,
      "fat": 8.0,
      "fibre": 20.0,
      "basis": "dry spice blend",
      "source": "Typical spice blend (verify FORKYA blend)"
    },
    "fresh_vegetables": {
      "kcal": 35,
      "protein": 1.5,
      "carbs": 7.0,
      "fat": 0.2,
      "fibre": 2.5,
      "basis": "mixed (carrot, beans, cabbage avg.)",
      "source": "Average of listed veg (verify FORKYA mix)"
    },
    "cooking_oil": {
      "kcal": 884,
      "protein": 0.0,
      "carbs": 0.0,
      "fat": 100.0,
      "fibre": 0.0,
      "basis": "any vegetable oil",
      "source": "USDA SR 172336 vegetable oil"
    }
  },
  "questionnaire": {
    "goal": {
      "label": "What’s your goal?",
      "hint": "This picks your bowl version. You can change it later.",
      "required": true,
      "type": "single",
      "options": [
        {
          "value": "fat_loss",
          "label": "Lose fat",
          "sub": "Fat Loss version",
          "profile": "FAT_LOSS",
          "icon": "flame"
        },
        {
          "value": "muscle_gain",
          "label": "Build muscle",
          "sub": "Muscle Gain version",
          "profile": "MUSCLE_GAIN",
          "icon": "dumbbell"
        },
        {
          "value": "protein",
          "label": "More protein, same calories",
          "sub": "Lean Protein version",
          "profile": "LEAN_PROTEIN",
          "icon": "bolt"
        },
        {
          "value": "balanced",
          "label": "Just eat clean",
          "sub": "Standard version",
          "profile": "BALANCED",
          "icon": "leaf"
        }
      ]
    },
    "activity": {
      "label": "How active is your day?",
      "hint": "Helps us rank bowls for your energy needs.",
      "required": true,
      "type": "single",
      "options": [
        {
          "value": "low",
          "label": "Mostly sitting",
          "sub": "Desk job, little walking",
          "icon": "sofa"
        },
        {
          "value": "light",
          "label": "Lightly active",
          "sub": "Some walking, on my feet a bit",
          "icon": "walk"
        },
        {
          "value": "moderate",
          "label": "Moderately active",
          "sub": "Active job or regular walks",
          "icon": "run"
        },
        {
          "value": "very",
          "label": "Very active",
          "sub": "Physical work or daily training",
          "icon": "flame"
        }
      ]
    },
    "workout": {
      "label": "How often do you work out?",
      "hint": "Gym, sports, yoga, running: anything counts.",
      "required": true,
      "type": "single",
      "options": [
        {
          "value": "0",
          "label": "Not right now",
          "badge": "0",
          "sub": "days a week"
        },
        {
          "value": "1-2",
          "label": "1–2 days",
          "badge": "1–2",
          "sub": "a week"
        },
        {
          "value": "3-4",
          "label": "3–4 days",
          "badge": "3–4",
          "sub": "a week"
        },
        {
          "value": "5+",
          "label": "5+ days",
          "badge": "5+",
          "sub": "a week"
        }
      ]
    },
    "diet": {
      "label": "What do you eat?",
      "required": true,
      "type": "single",
      "options": [
        {
          "value": "nonveg",
          "label": "Non-veg",
          "sub": "Chicken, egg and veg",
          "icon": "chicken"
        },
        {
          "value": "egg",
          "label": "Eggetarian",
          "sub": "Egg and veg",
          "icon": "egg"
        },
        {
          "value": "veg",
          "label": "Vegetarian",
          "sub": "Veg only",
          "icon": "sprout"
        }
      ]
    },
    "allergy": {
      "label": "Any food allergies?",
      "required": true,
      "type": "yesno",
      "options": [
        {
          "value": "no",
          "label": "No allergies",
          "icon": "check"
        },
        {
          "value": "yes",
          "label": "Yes, I have allergies",
          "icon": "alert"
        }
      ],
      "detail": {
        "label": "What are you allergic to?",
        "placeholder": "e.g. peanuts, milk, egg, gluten",
        "maxLength": 120
      }
    },
    "spice": {
      "label": "How spicy do you like it?",
      "hint": "We’ll pass this to our kitchen.",
      "required": true,
      "type": "single",
      "options": [
        {
          "value": "mild",
          "label": "Mild",
          "sub": "Easy on the heat",
          "chili": 1
        },
        {
          "value": "medium",
          "label": "Medium",
          "sub": "Our regular level",
          "chili": 2
        },
        {
          "value": "spicy",
          "label": "Spicy",
          "sub": "Bring the heat",
          "chili": 3
        }
      ]
    },
    "focus": {
      "label": "What matters most?",
      "hint": "Pick up to 3. We’ll rank bowls for you.",
      "required": true,
      "type": "multi",
      "maxSelect": 3,
      "noneValue": "none",
      "options": [
        {
          "value": "protein",
          "label": "High protein",
          "icon": "bolt"
        },
        {
          "value": "fibre",
          "label": "High fibre",
          "icon": "leaf"
        },
        {
          "value": "lowcal",
          "label": "Fewer calories",
          "icon": "feather"
        },
        {
          "value": "balanced",
          "label": "Balanced macros",
          "icon": "scale"
        },
        {
          "value": "none",
          "label": "No preference",
          "icon": "smile"
        }
      ]
    }
  },
  "products": [
    {
      "id": "quinoa_club",
      "no": "01",
      "name": "Quinoa Club",
      "product": "Quinoa Chicken Bowl",
      "mrp": 269,
      "type": "NON-VEG",
      "image": "01_Quinoa_Club",
      "description": "A wholesome quinoa-based bowl with chicken, chickpeas, broccoli and fresh vegetables.",
      "contains": {
        "meat": true,
        "egg": false
      },
      "ingredients": [
        "quinoa",
        "chicken",
        "chickpeas",
        "broccoli",
        "fresh_vegetables",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 500,
          "protein": 44,
          "carbs": 50,
          "fat": 14,
          "fibre": 9
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "quinoa": 165,
          "chicken": 110,
          "chickpeas": 30,
          "broccoli": 40,
          "fresh_vegetables": 40,
          "cooking_oil": 5
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "quinoa": 90,
            "chicken": 125,
            "chickpeas": 30,
            "broccoli": 70,
            "fresh_vegetables": 70,
            "cooking_oil": 2
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "quinoa": 205,
            "chicken": 165,
            "chickpeas": 40,
            "broccoli": 40,
            "fresh_vegetables": 40,
            "cooking_oil": 5
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "quinoa": 130,
            "chicken": 145,
            "chickpeas": 30,
            "broccoli": 50,
            "fresh_vegetables": 50,
            "cooking_oil": 4
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "badge": "PCOS-CONSCIOUS OPTION",
      "badgeNote": "A thoughtfully balanced choice for anyone mindful of what they eat. Not intended to treat, prevent or cure any medical condition.",
      "price": 239
    },
    {
      "id": "egg_theory",
      "no": "02",
      "name": "Egg Theory",
      "product": "Egg Protein Rice Bowl",
      "mrp": 189,
      "type": "NON-VEG",
      "image": "02_Egg_Theory",
      "description": "Rice, whole eggs, egg whites, chickpeas, sprouts and vegetables.",
      "contains": {
        "meat": false,
        "egg": true
      },
      "ingredients": [
        "rice",
        "egg_whole",
        "egg_white",
        "chickpeas",
        "sprouts",
        "fresh_vegetables",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 525,
          "protein": 36,
          "carbs": 48,
          "fat": 17,
          "fibre": 9
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "rice": 95,
          "egg_whole": 100,
          "egg_white": 105,
          "chickpeas": 35,
          "sprouts": 50,
          "fresh_vegetables": 40,
          "cooking_oil": 5
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "rice": 50,
            "egg_whole": 50,
            "egg_white": 180,
            "chickpeas": 35,
            "sprouts": 50,
            "fresh_vegetables": 70,
            "cooking_oil": 2
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "rice": 120,
            "egg_whole": 100,
            "egg_white": 160,
            "chickpeas": 45,
            "sprouts": 60,
            "fresh_vegetables": 40,
            "cooking_oil": 5
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "rice": 75,
            "egg_whole": 100,
            "egg_white": 145,
            "chickpeas": 35,
            "sprouts": 50,
            "fresh_vegetables": 50,
            "cooking_oil": 4
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "price": 159
    },
    {
      "id": "med_club",
      "no": "03",
      "name": "Med Club",
      "product": "Mediterranean Chicken Rice Bowl",
      "mrp": 249,
      "type": "NON-VEG",
      "image": "03_Med_Club",
      "description": "Chicken, rice, bell peppers, cucumber, olives and Greek yoghurt basil sauce.",
      "contains": {
        "meat": true,
        "egg": false
      },
      "ingredients": [
        "chicken",
        "rice",
        "capsicum",
        "cucumber",
        "olives",
        "greek_yoghurt_basil_sauce",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 490,
          "protein": 37,
          "carbs": 48,
          "fat": 13,
          "fibre": 4
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "chicken": 100,
          "rice": 140,
          "capsicum": 70,
          "cucumber": 30,
          "olives": 25,
          "greek_yoghurt_basil_sauce": 40,
          "cooking_oil": 6
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 115,
            "rice": 75,
            "capsicum": 120,
            "cucumber": 50,
            "olives": 15,
            "greek_yoghurt_basil_sauce": 25,
            "cooking_oil": 3
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 150,
            "rice": 175,
            "capsicum": 70,
            "cucumber": 30,
            "olives": 25,
            "greek_yoghurt_basil_sauce": 40,
            "cooking_oil": 6
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 130,
            "rice": 110,
            "capsicum": 85,
            "cucumber": 35,
            "olives": 20,
            "greek_yoghurt_basil_sauce": 30,
            "cooking_oil": 5
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "price": 219
    },
    {
      "id": "green_room",
      "no": "04",
      "name": "Green Room",
      "product": "Healthy Vegetable Rice Bowl",
      "mrp": 179,
      "type": "VEG",
      "image": "04_Green_Room",
      "description": "Rice, tofu, zucchini, mushrooms, broccoli and fresh vegetables.",
      "contains": {
        "meat": false,
        "egg": false
      },
      "ingredients": [
        "rice",
        "tofu",
        "zucchini",
        "mushrooms",
        "broccoli",
        "fresh_vegetables",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 410,
          "protein": 25,
          "carbs": 48,
          "fat": 16,
          "fibre": 7
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "rice": 125,
          "tofu": 105,
          "zucchini": 70,
          "mushrooms": 70,
          "broccoli": 35,
          "fresh_vegetables": 30,
          "cooking_oil": 6
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "rice": 70,
            "tofu": 120,
            "zucchini": 120,
            "mushrooms": 120,
            "broccoli": 60,
            "fresh_vegetables": 50,
            "cooking_oil": 3
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "rice": 155,
            "tofu": 160,
            "zucchini": 70,
            "mushrooms": 70,
            "broccoli": 35,
            "fresh_vegetables": 30,
            "cooking_oil": 6
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "rice": 100,
            "tofu": 135,
            "zucchini": 85,
            "mushrooms": 85,
            "broccoli": 40,
            "fresh_vegetables": 35,
            "cooking_oil": 5
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "price": 149
    },
    {
      "id": "pepperd",
      "no": "05",
      "name": "PepperD",
      "product": "Pepper Chicken Rice Bowl",
      "mrp": 209,
      "type": "NON-VEG",
      "image": "05_PepperD",
      "description": "Pepper-seasoned chicken, rice, capsicum, onion and fresh vegetables.",
      "contains": {
        "meat": true,
        "egg": false
      },
      "ingredients": [
        "chicken",
        "pepper_seasoning",
        "rice",
        "capsicum",
        "onion",
        "fresh_vegetables",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 460,
          "protein": 32,
          "carbs": 48,
          "fat": 14,
          "fibre": 6
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "chicken": 90,
          "pepper_seasoning": 4,
          "rice": 120,
          "capsicum": 70,
          "onion": 20,
          "fresh_vegetables": 85,
          "cooking_oil": 10
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 105,
            "pepper_seasoning": 4,
            "rice": 65,
            "capsicum": 120,
            "onion": 35,
            "fresh_vegetables": 150,
            "cooking_oil": 5
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 135,
            "pepper_seasoning": 4,
            "rice": 150,
            "capsicum": 70,
            "onion": 20,
            "fresh_vegetables": 85,
            "cooking_oil": 10
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 115,
            "pepper_seasoning": 4,
            "rice": 95,
            "capsicum": 85,
            "onion": 25,
            "fresh_vegetables": 100,
            "cooking_oil": 8
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "price": 179
    },
    {
      "id": "spaghetti_twist",
      "no": "06",
      "name": "Spaghetti Twist",
      "product": "Garlic Chicken Spaghetti",
      "mrp": 269,
      "type": "NON-VEG",
      "image": "06_Spaghetti_Twist",
      "description": "Garlic butter spaghetti with chicken, mushrooms, zucchini and vegetables.",
      "contains": {
        "meat": true,
        "egg": false
      },
      "ingredients": [
        "spaghetti",
        "garlic_butter",
        "garlic",
        "chicken",
        "mushrooms",
        "zucchini",
        "fresh_vegetables",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 555,
          "protein": 43,
          "carbs": 64,
          "fat": 14,
          "fibre": 7
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "spaghetti": 170,
          "garlic_butter": 5,
          "garlic": 8,
          "chicken": 110,
          "mushrooms": 30,
          "zucchini": 30,
          "fresh_vegetables": 80,
          "cooking_oil": 3
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "spaghetti": 95,
            "garlic_butter": 2,
            "garlic": 8,
            "chicken": 125,
            "mushrooms": 50,
            "zucchini": 50,
            "fresh_vegetables": 140,
            "cooking_oil": 2
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "spaghetti": 210,
            "garlic_butter": 5,
            "garlic": 8,
            "chicken": 165,
            "mushrooms": 30,
            "zucchini": 30,
            "fresh_vegetables": 80,
            "cooking_oil": 3
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "spaghetti": 135,
            "garlic_butter": 4,
            "garlic": 8,
            "chicken": 145,
            "mushrooms": 35,
            "zucchini": 35,
            "fresh_vegetables": 95,
            "cooking_oil": 2
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "price": 239
    },
    {
      "id": "fajita_flirt",
      "no": "07",
      "name": "Fajita Flirt",
      "product": "Chicken Fajita Rice Bowl",
      "mrp": 249,
      "type": "NON-VEG",
      "image": "07_Fajita_Flirt",
      "houseFavourite": true,
      "description": "Fajita-seasoned chicken, rice, colourful capsicum, corn and fresh vegetables.",
      "contains": {
        "meat": true,
        "egg": false
      },
      "ingredients": [
        "chicken",
        "fajita_seasoning",
        "rice",
        "capsicum",
        "corn",
        "fresh_vegetables",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 440,
          "protein": 33,
          "carbs": 53,
          "fat": 12,
          "fibre": 6
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "chicken": 90,
          "fajita_seasoning": 8,
          "rice": 120,
          "capsicum": 90,
          "corn": 25,
          "fresh_vegetables": 45,
          "cooking_oil": 6
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 105,
            "fajita_seasoning": 8,
            "rice": 65,
            "capsicum": 160,
            "corn": 15,
            "fresh_vegetables": 80,
            "cooking_oil": 3
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 135,
            "fajita_seasoning": 8,
            "rice": 150,
            "capsicum": 90,
            "corn": 25,
            "fresh_vegetables": 45,
            "cooking_oil": 6
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 115,
            "fajita_seasoning": 8,
            "rice": 95,
            "capsicum": 110,
            "corn": 20,
            "fresh_vegetables": 55,
            "cooking_oil": 5
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "badge": "FORKYA HOUSE FAVOURITE",
      "featured": true,
      "price": 219
    },
    {
      "id": "garden_glow",
      "no": "08",
      "name": "Garden Glow",
      "product": "Healthy Vegetable Salad",
      "mrp": 169,
      "type": "VEG",
      "image": "08_Garden_Glow",
      "description": "Chickpeas, tofu, mushrooms, broccoli, lettuce, fresh vegetables and yoghurt dressing.",
      "contains": {
        "meat": false,
        "egg": false
      },
      "ingredients": [
        "chickpeas",
        "tofu",
        "mushrooms",
        "broccoli",
        "lettuce",
        "fresh_vegetables",
        "yoghurt_dressing",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 415,
          "protein": 23,
          "carbs": 48,
          "fat": 16,
          "fibre": 14
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "chickpeas": 120,
          "tofu": 50,
          "mushrooms": 30,
          "broccoli": 40,
          "lettuce": 30,
          "fresh_vegetables": 70,
          "yoghurt_dressing": 60,
          "cooking_oil": 6
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chickpeas": 90,
            "tofu": 75,
            "mushrooms": 40,
            "broccoli": 50,
            "lettuce": 40,
            "fresh_vegetables": 90,
            "yoghurt_dressing": 35,
            "cooking_oil": 3
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chickpeas": 150,
            "tofu": 75,
            "mushrooms": 30,
            "broccoli": 40,
            "lettuce": 30,
            "fresh_vegetables": 70,
            "yoghurt_dressing": 60,
            "cooking_oil": 6
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chickpeas": 120,
            "tofu": 65,
            "mushrooms": 35,
            "broccoli": 50,
            "lettuce": 35,
            "fresh_vegetables": 85,
            "yoghurt_dressing": 50,
            "cooking_oil": 5
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "price": 139
    },
    {
      "id": "garden_grilled",
      "no": "09",
      "name": "Garden Grilled",
      "product": "Grilled Chicken Salad",
      "mrp": 199,
      "type": "NON-VEG",
      "image": "09_Garden_Grilled",
      "description": "Seasoned grilled chicken with lettuce, cucumber, red cabbage, carrot, baby corn, olives, gherkins and herbs.",
      "contains": {
        "meat": true,
        "egg": false
      },
      "ingredients": [
        "chicken",
        "lettuce",
        "cucumber",
        "red_cabbage",
        "carrot",
        "baby_corn",
        "olives",
        "gherkins",
        "herbs",
        "corn",
        "cooking_oil"
      ],
      "standard": {
        "servingWeightG": null,
        "nutrition": {
          "kcal": 430,
          "protein": 34,
          "carbs": 50,
          "fat": 13,
          "fibre": 15
        },
        "nutritionStatus": "MENU_ESTIMATE",
        "quantities": {
          "chicken": 90,
          "lettuce": 80,
          "cucumber": 80,
          "red_cabbage": 70,
          "carrot": 70,
          "baby_corn": 50,
          "olives": 25,
          "gherkins": 30,
          "herbs": 6,
          "corn": 120,
          "cooking_oil": 5
        },
        "quantityStatus": "DRAFT_CALCULATED"
      },
      "profiles": {
        "BALANCED": {
          "status": "USES_STANDARD"
        },
        "FAT_LOSS": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 105,
            "lettuce": 100,
            "cucumber": 100,
            "red_cabbage": 90,
            "carrot": 90,
            "baby_corn": 60,
            "olives": 15,
            "gherkins": 40,
            "herbs": 6,
            "corn": 70,
            "cooking_oil": 2
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "MUSCLE_GAIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 135,
            "lettuce": 80,
            "cucumber": 80,
            "red_cabbage": 70,
            "carrot": 70,
            "baby_corn": 50,
            "olives": 25,
            "gherkins": 30,
            "herbs": 6,
            "corn": 120,
            "cooking_oil": 5
          },
          "servingWeightG": null,
          "nutrition": null
        },
        "LEAN_PROTEIN": {
          "status": "DRAFT_CALCULATED",
          "quantities": {
            "chicken": 115,
            "lettuce": 95,
            "cucumber": 95,
            "red_cabbage": 85,
            "carrot": 85,
            "baby_corn": 60,
            "olives": 20,
            "gherkins": 35,
            "herbs": 6,
            "corn": 95,
            "cooking_oil": 4
          },
          "servingWeightG": null,
          "nutrition": null
        }
      },
      "badge": "CORE",
      "price": 169
    }
  ],
  "mealTimes": {
    "options": [
      {
        "value": "LUNCH",
        "label": "Lunch",
        "times": [
          "LUNCH"
        ]
      },
      {
        "value": "DINNER",
        "label": "Dinner",
        "times": [
          "DINNER"
        ]
      },
      {
        "value": "BOTH",
        "label": "Lunch + Dinner",
        "times": [
          "LUNCH",
          "DINNER"
        ]
      }
    ],
    "labels": {
      "LUNCH": "Lunch",
      "DINNER": "Dinner"
    },
    "default": "LUNCH"
  },
  "menu": {
    "nutritionNote": "Nutrition values are preliminary estimates per serving for menu planning. They are not laboratory-verified and may vary with portion size and preparation.",
    "categories": [
      {
        "id": "rice-grain",
        "number": "01",
        "title": "Rice & Grain Bowls",
        "intro": "Warm grains, lean protein and plenty of colour. Built to keep you going.",
        "items": [
          "fajita_flirt",
          "quinoa_club",
          "egg_theory",
          "med_club",
          "green_room",
          "pepperd",
          "spaghetti_twist"
        ]
      },
      {
        "id": "salads",
        "number": "02",
        "title": "Fresh Salad Bowls",
        "intro": "Crisp, cool and properly filling. Fresh leaves, real protein, zero fuss.",
        "items": [
          "garden_glow",
          "garden_grilled"
        ]
      }
    ]
  },
  "singleOrder": {
    "maxQtyPerItem": 10,
    "mealTimes": [
      "LUNCH",
      "DINNER"
    ]
  },
  "profileOrder": [
    "BALANCED",
    "FAT_LOSS",
    "MUSCLE_GAIN",
    "LEAN_PROTEIN"
  ],
  "questionnaireRules": {
    "proteinBoost": "If activity is \"very\" or workout is \"3-4\"/\"5+\", \"protein\" is added to the ranking priorities (max 3) when the goal is not Lose fat and the customer has not already chosen it."
  }
};

<?php

namespace App\Helpers;

class AgeRestrictedProductChecker
{
    const AGE_RESTRICTED_PRODUCT_NAMES = [
        'alcohol',
        'knives',
        'knife',
        'liquor',
        'spirits',
        'whiskey',
        'vodka',
        'beer',
        'wine',
        'tequila',
        'cognac',
        'brandy',
        'champagne',
        'hard seltzer',
        'cider',
        'malt beverage',
        'distilled spirits',
        'liqueur',
        'bourbon',
        'rum',
        'gin',
        'vodka tonic',
        'vodka soda',
        'vodka cranberry',
        'vodka martini',
        'vodka tonic water',
        'vodka orange juice',
        'vodka lemonade',
        'whiskey sour',
        'whiskey ginger ale',
        'whiskey cola',
        'whiskey on the rocks',
        'whiskey neat',
        'whiskey highball',
        'whiskey old fashioned',
        'champagne',
    ];

    const AGE_RESTRICTED_KNIFE_CATEGORY = [
        'kitchen knives',
        'outdoor & survival knives',
        'pocket knives',
        'folding knives',
        'tactical knives',
        'combat knives',
        'collectibles knives',
        'decorative knives',
        "chef's knives",
        'paring knives',
        'utility knives',
        'bread knives',
        'boning knives',
        'slicing knives',
        'carving knives',
        'cleavers',
        'santoku knives',
        'steak knives',
        'knife sets',
        'sharpeners & accessories',
        'hunting knives',
        'bushcraft knives',
        'camping knives',
        'fixed blade knives (general)',
        'machetes',
        'everyday carry (edc) knives',
        'multi-tools (with knife blades)',
        'assisted opening knives',
        'automatic knives (switchblades)',
        'daggers',
        'combat knives',
        'karambits',
        'throwing knives',
    ];

    const AGE_RESTRICTED_ALCOHOL_CATEGORY = [
        'lager',
        'ale',
        'stout/porter',
        'ipa (india pale ale)',
        'craft beer',
        'cider',
        'non-alcoholic beer',
        'red wine',
        'white wine',
        'rosé wine',
        'sparkling wine (champagne, prosecco, cava)',
        'dessert wine',
        'fortified wine (port, sherry)',
        'whiskey',
        'vodka',
        'gin',
        'rum',
        'tequila',
        'mezcal',
        'brandy',
        'cognac',
        'liqueurs',
        'hard seltzers',
        'canned cocktails',
        'flavored malt beverages',
    ];

    public function isAgeRestrictedProduct(string $productName, string $category): bool
    {
        $productName = strtolower($productName);
        $category = strtolower($category);

        foreach (self::AGE_RESTRICTED_PRODUCT_NAMES as $restrictedName) {
            if (str_contains($productName, $restrictedName)) {
                return true;
            }
        }

        if (in_array($category, self::AGE_RESTRICTED_KNIFE_CATEGORY) || in_array($category, self::AGE_RESTRICTED_ALCOHOL_CATEGORY)) {
            return true;
        }

        return false;
    }
}

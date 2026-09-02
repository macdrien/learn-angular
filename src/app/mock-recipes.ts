import { RecipeModel } from './models';

export const MOCK_RECIPES: RecipeModel[] = [
    {
        id: 1,
        name: 'Café French Press',
        description: 'Pour une personne: Mélanger le café et l\'eau chaude dans la cafetière à piston. Après 4 mintues environ, presser le piston et servir',
        ingredients: [
            {
                name: 'Café moulu mouture grossière',
                quantity: 6,
                unit: 'g'
            }, 
            { 
                name: 'Eau à 92°C',
                quantity: 100,
                unit: 'g'
            }
        ]
    },
    {
        id: 2,
        name: 'Café espresso',
        description: 'Mettre le café moulu dans le porte filtre. Placer le porte filtre sur le percolateur. Lancer l\'extraction.',
        ingredients: [
            {
                name: 'Café moulu mouture espresso',
                quantity: 6,
                unit: 'g'
            },
        ],
    },
];
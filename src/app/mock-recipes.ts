import { RecipeModel } from './models';

export const MOCK_RECIPES: RecipeModel[] = [
    {
        id: 1,
        name: 'Café French Press',
        imgUrl: 'https://images.unsplash.com/photo-1613536844480-ac5d7b1b6ed1?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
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
        imgUrl: 'https://images.unsplash.com/photo-1558416165-5fb04b79b0e7?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'Mettre le café moulu dans le porte filtre. Placer le porte filtre sur le percolateur. Lancer l\'extraction.',
        ingredients: [
            {
                name: 'Café moulu mouture espresso',
                quantity: 6,
                unit: 'g'
            }, 
            { 
                name: 'Eau à 92°C',
                quantity: 5,
                unit: 'cL'
            }
        ],
    },
];
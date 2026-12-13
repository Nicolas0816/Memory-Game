import { GameThemes } from './interfaces';

/**
 * All available themes. The keys match the `value` of the theme radio buttons
 * in `index.html` and the `data-theme` attribute on the body.
 */
export const themes: Record<'code' | 'gaming', GameThemes> = {
    'code': {
        name: 'Code',
        cardBackImg: 'public/assets/themes/code/Property 1=Component 21.png',
        previewImg: 'public/assets/main-menu/Code-Theme.png',
        winnerImg: {
            Orange: 'public/assets/themes/code/menu_icons/chess_orange.png',
            Blue: 'public/assets/themes/code/menu_icons/chess_blue.png'
        },
        drawImg: 'public/assets/themes/code/menu_icons/Scale_Icon.png',
        images: [            
            'public/assets/themes/code/Bootstrap 1.png',
            'public/assets/themes/code/Angular Icon 1.png',
            'public/assets/themes/code/CSS Logo 1.png',
            'public/assets/themes/code/django Icon 1.png',
            'public/assets/themes/code/Firebase 1.png',
            'public/assets/themes/code/github-logo-svgrepo-com 1.png',
            'public/assets/themes/code/Group 16.png',
            'public/assets/themes/code/Group 17.png',
            'public/assets/themes/code/HTML Logo 1.png',
            'public/assets/themes/code/Javascript Logo 1.png',
            'public/assets/themes/code/Node.js_logo 1.png',
            'public/assets/themes/code/VS Code Icon 2.png',
            'public/assets/themes/code/python Icon 1.png',
            'public/assets/themes/code/Sass_Logo_Color 1.png',
            'public/assets/themes/code/SQL 1.png',
            'public/assets/themes/code/Terminal Logo 1.png',
            'public/assets/themes/code/TypeScript Logo 1.png',
            'public/assets/themes/code/Vector.png'
        ]
    },
    'gaming': {
        name: 'Gaming',
        cardBackImg: 'public/assets/themes/gaming/Rectangle 37.png',
        previewImg: 'public/assets/main-menu/Gaming-Theme.png',
        winnerImg: {
            Orange: 'public/assets/themes/gaming/menu_icons/pockal 1.png',
            Blue: 'public/assets/themes/gaming/menu_icons/pockal 1.png'
        },
        drawImg: 'public/assets/themes/gaming/menu_icons/Scale_Icon.png',
        images: [
            'public/assets/themes/gaming/Asset 3@2x 1.png',
            'public/assets/themes/gaming/Asset 4@2x 1.png',
            'public/assets/themes/gaming/Asset 5@2x 1.png',
            'public/assets/themes/gaming/Asset 6@2x 1.png',
            'public/assets/themes/gaming/Asset 8@2x 1.png',
            'public/assets/themes/gaming/Asset 8@2x 2.png',
            'public/assets/themes/gaming/Asset 9@2x 1.png',
            'public/assets/themes/gaming/Asset 10@2x 1.png',
            'public/assets/themes/gaming/Asset 11@2x 1.png',
            'public/assets/themes/gaming/Asset 12@2x 1.png',
            'public/assets/themes/gaming/Asset 13@2x 1.png',
            'public/assets/themes/gaming/Asset 14@2x 1.png',
            'public/assets/themes/gaming/Asset 15@2x 1.png',
            'public/assets/themes/gaming/Asset 16@2x 1.png',
            'public/assets/themes/gaming/Asset 17@2x 1.png',
            'public/assets/themes/gaming/Asset 18@2x 1.png',
            'public/assets/themes/gaming/Asset 19@2x 1.png',
            'public/assets/themes/gaming/play button@2x 1.png'
        ]
    }
} 
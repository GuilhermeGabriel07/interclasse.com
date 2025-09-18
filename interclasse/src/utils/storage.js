export const LS_KEYS = {
TEAMS: "interclasse_teams_v1",
GAMES: "interclasse_games_v1",
THEME: "interclasse_theme_v1",
ADMIN: "interclasse_admin_v1",
};


export function saveToLS(key, value) {
localStorage.setItem(key, JSON.stringify(value));
}


export function loadFromLS(key, fallback) {
const v = localStorage.getItem(key);
return v ? JSON.parse(v) : fallback;}
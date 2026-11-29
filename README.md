# MUBASE — site web officiel

Site vitrine de MUBASE (Goma, Himbi 2) : **Gym**, **Salon**, **Coffee & Restaurant**, **Lavage**.

100 % statique (HTML, CSS, JavaScript), sans build, hébergé sur GitHub Pages.

## Modifier le contenu

| Quoi | Où |
|---|---|
| Textes, tarifs gym, services salon et lavage, adresse | `index.html` |
| Menu du resto (catégories, plats, prix) | `js/menu.js` |
| Numéro WhatsApp utilisé par tous les boutons | `js/main.js` (`WHATSAPP`) |
| Événements (masqués automatiquement après la date `data-until`) | section `#evenements` de `index.html` |
| Photos (galerie, héros, affiches) | `assets/img/` |
| Couleurs et mise en page | `css/style.css` |

## Lancer en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

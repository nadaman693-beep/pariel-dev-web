//================ MENU (Ne pas supprimer, utilisez le et ecrivez votre code en dessous de celui-ci!) =======================
const menu = [
  {
    id: 1,
    nom: "Pizza Margherita",
    categorie: "Pizza",
    description: "Sauce tomate, mozzarella, basilic frais",
    prix: 10,
    stock: 8,
  },
  {
    id: 2,
    nom: "Pizza Pepperoni",
    categorie: "Pizza",
    description: "Sauce tomate, mozzarella, pepperoni",
    prix: 12,
    stock: 5,
  },
  {
    id: 3,
    nom: "Pizza 4 Fromages",
    categorie: "Pizza",
    description: "Mozzarella, gorgonzola, parmesan, emmental",
    prix: 13,
    stock: 0,
  },
  {
    id: 4,
    nom: "Burger Classique",
    categorie: "Burger",
    description: "Bœuf, cheddar, salade, tomate, sauce maison",
    prix: 11,
    stock: 10,
  },
  {
    id: 5,
    nom: "Burger Fromager",
    categorie: "Burger",
    description: "Double cheddar, bœuf, sauce fromage",
    prix: 12,
    stock: 0,
  },
  {
    id: 6,
    nom: "Burger Végétarien",
    categorie: "Burger",
    description: "Galette de légumes, salade, tomate",
    prix: 11,
    stock: 6,
  },
  {
    id: 7,
    nom: "Pâtes Carbonara",
    categorie: "Pâtes",
    description: "Crème, lardons, parmesan",
    prix: 12,
    stock: 4,
  },
  {
    id: 8,
    nom: "Pâtes Bolognaise",
    categorie: "Pâtes",
    description: "Sauce tomate, bœuf mijoté",
    prix: 11,
    stock: 7,
  },
  {
    id: 9,
    nom: "Salade César",
    categorie: "Salade",
    description: "Poulet, parmesan, croûtons",
    prix: 9,
    stock: 9,
  },
  {
    id: 10,
    nom: "Salade Végétarienne",
    categorie: "Salade",
    description: "Légumes frais, vinaigrette maison",
    prix: 8,
    stock: 3,
  },
  {
    id: 11,
    nom: "Tiramisu",
    categorie: "Dessert",
    description: "Café, mascarpone, cacao",
    prix: 6,
    stock: 5,
  },
  {
    id: 12,
    nom: "Fondant au chocolat",
    categorie: "Dessert",
    description: "Cœur coulant au chocolat noir",
    prix: 7,
    stock: 2,
  },
  {
    id: 13,
    nom: "Cheesecake",
    categorie: "Dessert",
    description: "Fromage frais, biscuit croquant",
    prix: 7,
    stock: 0,
  },
  {
    id: 14,
    nom: "Eau minérale",
    categorie: "Boisson",
    description: "Eau plate 50cl",
    prix: 3,
    stock: 20,
  },
  {
    id: 15,
    nom: "Soda",
    categorie: "Boisson",
    description: "Cola, orange ou citron",
    prix: 4,
    stock: 15,
  },
  {
    id: 16,
    nom: "Café",
    categorie: "Boisson",
    description: "Café expresso",
    prix: 2,
    stock: 25,
  },
];

// ================= VOTRE CODE =======================

let selectedPizzaId = null;
let filterAvailable = false;

// Quand la page charge
document.addEventListener('DOMContentLoaded', function() {
    afficherMenu();
    setupEvents();
    updateStats();
});

// Afficher le menu
function afficherMenu() {
    const container = document.getElementById('menu-container');
    container.innerHTML = '';
    
    let plats = menu;
    if (filterAvailable) {
        plats = menu.filter(p => p.stock > 0);
    }
    
    plats.forEach(pizza => {
        const div = document.createElement('div');
        div.className = `pizza-item ${pizza.stock === 0 ? 'unavailable' : ''}`;
        div.dataset.id = pizza.id;
        
        div.innerHTML = `
            <div class="pizza-name">${pizza.nom}</div>
            <div class="pizza-category">${pizza.categorie}</div>
            <div class="pizza-desc">${pizza.description}</div>
            <div class="pizza-price">${pizza.prix}€</div>
            <div class="pizza-stock ${pizza.stock > 0 ? 'available' : 'unavailable'}">
                ${pizza.stock > 0 ? pizza.stock + ' restants' : 'Épuisé'}
            </div>
            <div style="clear: both;"></div>
        `;
        
        if (pizza.stock > 0) {
            div.addEventListener('click', () => choisirPizza(pizza.id));
        }
        
        container.appendChild(div);
    });
    
    if (selectedPizzaId) {
        const selected = document.querySelector(`.pizza-item[data-id="${selectedPizzaId}"]`);
        if (selected) selected.classList.add('selected');
    }
}

// Choisir une pizza
function choisirPizza(id) {
    document.querySelectorAll('.pizza-item.selected').forEach(item => {
        item.classList.remove('selected');
    });
    
    selectedPizzaId = id;
    const selected = document.querySelector(`.pizza-item[data-id="${id}"]`);
    if (selected) selected.classList.add('selected');
    
    updateSelection();
}

// Mettre à jour l'affichage
function updateSelection() {
    const nomElement = document.getElementById('selected-dish');
    const details = document.getElementById('dish-details');
    const btn = document.getElementById('order-btn');
    
    if (!selectedPizzaId) {
        nomElement.textContent = 'Aucune sélection';
        details.classList.add('hidden');
        btn.disabled = true;
        return;
    }
    
    const pizza = menu.find(p => p.id === selectedPizzaId);
    if (!pizza) return;
    
    nomElement.textContent = pizza.nom;
    document.getElementById('dish-price').textContent = pizza.prix;
    document.getElementById('dish-stock').textContent = pizza.stock;
    details.classList.remove('hidden');
    btn.disabled = pizza.stock === 0;
}

// Commander
function commander() {
    const message = document.getElementById('order-message');
    
    if (!selectedPizzaId) {
        showMessage('Choisissez d\'abord une pizza !', 'error');
        return;
    }
    
    const pizza = menu.find(p => p.id === selectedPizzaId);
    if (!pizza) return;
    
    if (pizza.stock === 0) {
        showMessage('Cette pizza est épuisée !', 'error');
        return;
    }
    
    pizza.stock--;
    showMessage(`Commande réussie : ${pizza.nom} !`, 'success');
    
    afficherMenu();
    updateStats();
    updateSelection();
}

// Afficher message
function showMessage(text, type) {
    const element = document.getElementById('order-message');
    element.textContent = text;
    element.className = type;
    
    setTimeout(() => {
        element.textContent = '';
        element.className = '';
    }, 3000);
}

// Mettre à jour stats
function updateStats() {
    const total = menu.length;
    const disponibles = menu.filter(p => p.stock > 0).length;
    
    document.getElementById('total-dishes').textContent = total;
    document.getElementById('available-dishes').textContent = disponibles;
}

// Événements
function setupEvents() {
    document.getElementById('order-btn').addEventListener('click', commander);
    
    document.getElementById('show-all').addEventListener('click', () => {
        filterAvailable = false;
        afficherMenu();
    });
    
    document.getElementById('show-available').addEventListener('click', () => {
        filterAvailable = true;
        afficherMenu();
    });
    
    // Échap pour annuler
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            selectedPizzaId = null;
            document.querySelectorAll('.pizza-item.selected').forEach(item => {
                item.classList.remove('selected');
            });
            updateSelection();
        }
    });
}
// Configurações do mapa
const MAP_CONFIG = {
    center: [-7.0309451, -37.2899422], // Centro em Patos-PB
    zoom: 13,
    minZoom: 5,
    maxZoom: 19
};

// Inicializar o mapa
const map = L.map('map', {
    center: MAP_CONFIG.center,
    zoom: MAP_CONFIG.zoom,
    minZoom: MAP_CONFIG.minZoom,
    maxZoom: MAP_CONFIG.maxZoom,
    zoomControl: true
});

// Adicionar múltiplas camadas de tiles
const tileLayers = {
    'OpenStreetMap': L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }),
    'Satellite': L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; <a href="https://www.esri.com/">Esri</a>'
    })
};

// Adicionar camada padrão
tileLayers['OpenStreetMap'].addTo(map);

// Controle de camadas
L.control.layers(tileLayers).addTo(map);

// Classe para gerenciar postos
class PostoManager {
    constructor(map) {
        this.map = map;
        this.markers = [];
        this.markerGroup = L.layerGroup().addTo(map);
    }

    // Dados dos postos com mais informações
    getPostosData() {
        return [
            { 
                id: 1,
                nome: 'Posto Liberdade', 
                lat: -7.0309451, 
                lon: -37.2899422, 
                endereco: 'Travessa Felizardo Leite, João Dudu, Morro, Patos',
                telefone: '(83) 3421-0000',
                servicos: ['Gasolina', 'Etanol', 'Diesel'],
                horario: '24h'
            },
            { 
                id: 2,
                nome: 'Posto Patoense', 
                lat: -7.0366190, 
                lon: -37.2784790, 
                endereco: 'Rua Irineu Joffily, Santo Antônio, Patos',
                telefone: '(83) 3421-1111',
                servicos: ['Gasolina', 'Etanol', 'Diesel', 'GNV'],
                horario: '06:00 - 22:00'
            },
            { 
                id: 3,
                nome: 'Posto Gipagel', 
                lat: -7.0239084, 
                lon: -37.2775656, 
                endereco: 'Rua Major Wanderley, Centro, Patos',
                telefone: '(83) 3421-2222',
                servicos: ['Gasolina', 'Etanol', 'Diesel'],
                horario: '24h'
            },
            { 
                id: 4,
                nome: 'Posto Paizão', 
                lat: -7.0270319, 
                lon: -37.2764857, 
                endereco: 'Avenida Solon de Lucena, Centro, Patos',
                telefone: '(83) 3421-3333',
                servicos: ['Gasolina', 'Etanol', 'Diesel', 'Loja de Conveniência'],
                horario: '24h'
            }
        ];
    }

    // Criar popup personalizado
    createPopupContent(posto) {
        return `
            <div class="popup-content">
                <h3>${posto.nome}</h3>
                <p><strong>📍 Endereço:</strong> ${posto.endereco}</p>
                <p><strong>📞 Telefone:</strong> ${posto.telefone}</p>
                <p><strong>🕒 Horário:</strong> ${posto.horario}</p>
                <p><strong>⛽ Serviços:</strong> ${posto.servicos.join(', ')}</p>
                <button onclick="postoManager.mostrarRota(${posto.lat}, ${posto.lon})">
                    📍 Como Chegar
                </button>
            </div>
        `;
    }

    // Adicionar marcadores
    addMarkers() {
        const postos = this.getPostosData();
        
        postos.forEach(posto => {
            const marker = L.marker([posto.lat, posto.lon], {
                title: posto.nome
            });
            
            marker.bindPopup(this.createPopupContent(posto), {
                maxWidth: 300,
                className: 'custom-popup'
            });
            
            this.markers.push(marker);
            this.markerGroup.addLayer(marker);
        });
    }

    // Mostrar rota (exemplo básico)
    mostrarRota(lat, lon) {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                const userLat = position.coords.latitude;
                const userLon = position.coords.longitude;
                
                // Abrir no Google Maps (como exemplo)
                const url = `https://www.google.com/maps/dir/${userLat},${userLon}/${lat},${lon}`;
                window.open(url, '_blank');
            });
        } else {
            alert('Geolocalização não suportada pelo navegador');
        }
    }

    // Filtrar postos por serviço
    filtrarPorServico(servico) {
        const postos = this.getPostosData();
        this.markerGroup.clearLayers();
        
        postos.forEach(posto => {
            if (posto.servicos.includes(servico)) {
                const marker = L.marker([posto.lat, posto.lon], {
                    title: posto.nome
                });
                marker.bindPopup(this.createPopupContent(posto));
                this.markerGroup.addLayer(marker);
            }
        });
    }

    // Mostrar todos os postos
    mostrarTodos() {
        this.markerGroup.clearLayers();
        this.addMarkers();
    }
}

// Inicializar gerenciador de postos
const postoManager = new PostoManager(map);
postoManager.addMarkers();

// Adicionar controles personalizados
const customControl = L.control({position: 'topright'});
customControl.onAdd = function(map) {
    const div = L.DomUtil.create('div', 'custom-controls');
    div.innerHTML = `
        <div class="control-panel">
            <h4>Filtros</h4>
            <button onclick="postoManager.mostrarTodos()">Todos</button>
            <button onclick="postoManager.filtrarPorServico('GNV')">Apenas GNV</button>
            <button onclick="postoManager.filtrarPorServico('Loja de Conveniência')">Com Loja</button>
        </div>
    `;
    return div;
};
customControl.addTo(map);

// Adicionar escala
L.control.scale().addTo(map);
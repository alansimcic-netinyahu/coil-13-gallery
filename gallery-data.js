// Photos come from Wikimedia Commons (free licences). Replace or add your own photos in assets/images/ if you wish.
// category: "city", "river" or "transport"
const WC = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=900";
const galleryPhotos = [
  {src:WC("Nova Gorica.jpg"),title:"Nova Gorica",description:"A planned city founded after 1947, close to the Italian border.",category:"city",author:"Wikimedia Commons"},
  {src:WC("The famous square Transalpina.jpg"),title:"Transalpina Square",description:"The border square shared with Gorizia: climate does not stop at borders.",category:"city",author:"Wikimedia Commons"},
  {src:WC("Nova Gorica 0720069 1600x1062 77.jpg"),title:"Green and urban",description:"Trees and open space help cool a city in hot summers.",category:"city",author:"Wikimedia Commons"},
  {src:WC("Nova Gorica (51589965143).jpg"),title:"City view",description:"Buildings use lots of energy: insulation and solar roofs can help.",category:"city",author:"Wikimedia Commons"},
  {src:WC("Nova Gorica (51590644950).jpg"),title:"Everyday streets",description:"Safe walking and cycling routes cut car emissions.",category:"city",author:"Wikimedia Commons"},
  {src:WC("Isonzo vicino Nova Gorica.jpg"),title:"The Soča (Isonzo)",description:"Rivers react to drought and heavy rain.",category:"river",author:"Wikimedia Commons"},
  {src:WC("Soča river (14806521534).jpg"),title:"Clean water",description:"Healthy rivers need protected nature and less pollution.",category:"river",author:"Wikimedia Commons"},
  {src:WC("Nova Gorica 0720069 71.jpg"),title:"Road bridge over the river",description:"Roads connect us, but road transport is a big source of CO₂.",category:"transport",author:"Wikimedia Commons"},
  {src:WC("Solkan railway bridge 01.jpg"),title:"Solkan railway bridge",description:"A famous stone arch bridge: trains are a low-carbon way to travel.",category:"transport",author:"Wikimedia Commons"},
  {src:WC("Nova Gorica Solkan Eisenbahnbruecke ueber die Soca 120720069 1600x1062 88.jpg"),title:"Rail over the Soča",description:"Old infrastructure can serve a greener future.",category:"transport",author:"Wikimedia Commons"},
  {src:WC("20240805 Slowenien Nova Gorica Bahnhof Umbau Bahnsteig.jpg"),title:"Station rebuild",description:"Upgrading the railway station makes train travel easier.",category:"transport",author:"Wikimedia Commons"},
  {src:WC("20240805 Slowenien Nova Gorica Bahnhof Umbau Übersicht.jpg"),title:"Station overview",description:"Better public transport means fewer cars on the road.",category:"transport",author:"Wikimedia Commons"},
  {src:WC("20260602 Slowenien Wocheiner Bahn Nova Gorica Empfangsgebäude.jpg"),title:"Station building",description:"Nova Gorica station after the rebuild works (June 2026). Trains are a low-carbon way to travel.",category:"transport",author:"Wikimedia Commons"},
  {src:WC("20260602 Slowenien Wocheiner Bahn Nova Gorica Bahnsteig FLIRT 610 Bahnhofsschild.jpg"),title:"Platform and station sign",description:"A modern electric train waits at the platform of the Nova Gorica station.",category:"transport",author:"Wikimedia Commons"},
  {src:WC("20260602 Slowenien Wocheiner Bahn Nova Gorica Bahnhof aus Richtung Nova Gorica.jpg"),title:"The station from the city side",description:"Rail connects Nova Gorica with the Soča valley and the Karst.",category:"transport",author:"Wikimedia Commons"},
  {src:"station-nova-gorica.jpg",title:"The renovated station",description:"The restored historic station building with a new platform. A modern train to Jesenice waits for passengers: rail is a low-carbon way to travel.",category:"transport",author:"Photo from the internet"},
  {src:"bus-gorizia-nova-gorica.jpg",pos:"center 30%",title:"Electric bus across the border",description:"A 100 % electric bus on the line Gorizia–Nova Gorica (operator TPL FVG), dressed in the colours of GO! 2025.",category:"transport",author:"Photo from the internet"},
  {src:"nomago-bikes.jpg",pos:"center 65%",title:"Nomago Bikes e-bikes",description:"Electric bikes at a docking station. The Nomago Bikes system also runs GO2GO, the shared bikes of Nova Gorica and Gorizia.",category:"transport",author:"Photo from the internet"}
];

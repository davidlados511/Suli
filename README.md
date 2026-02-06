# Express Fájl Feltöltő Projekt

Ez a projekt egy Express.js alapú szerveralkalmazás, amely lehetővé teszi fájlok feltöltését, azok lekérdezését és statikus kiszolgálását.

## Végpontok

1. **POST /upload**
   - Fájl feltöltés.
   - A fájlok az `uploads/` mappába kerülnek, és egyedi fájlnévvel lesznek elmentve.
   - Válasz: JSON, amely tartalmazza a fájl nevét és elérési útját.

2. **GET /files**
   - A `uploads/` mappában található fájlok listáját adja vissza.
   - Válasz: JSON tömb, amely tartalmazza a fájlok nevét és URL-jét.

3. **Statikus fájlkiszolgálás**
   - A fájlok közvetlenül elérhetők lesznek az URL-en keresztül, például: `http://localhost:3000/uploads/filename.jpg`.

## Telepítés és futtatás

1. Klónozd a repositoryt:

   ```bash
   git clone <repo-url>
   cd project-root
## Lados Dávid

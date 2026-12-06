# Setup on Windows (PowerShell)

The dashboard needs only Node.js 20 or newer (tested on Node 22) and works with no internet once installed. At runtime it calls no external service: no CDN, map tiles, remote fonts or analytics. The only request it makes is for its own data file (`/data/projects.json`) from the local server on your machine.

**Install first if `node -v` or `git --version` is not recognized:** Node.js LTS from https://nodejs.org and Git from https://git-scm.com, then close PowerShell and open a new window so it sees them.

```powershell
node -v                      # should print v20 or higher
git clone https://github.com/allimdlv/icare2026-amdv-bantay-baha.git
cd icare2026-amdv-bantay-baha
npm install                  # needs internet ONCE
npm run build
npm run start                # then open http://localhost:3000
```

Offline demo: run `npm install` and `npm run build` while online, once. After that `npm run start` works with the network off. `next.config.mjs` sets `NEXT_TELEMETRY_DISABLED=1`, which stops Next.js sending its anonymous build telemetry. It is scoped to this folder and changes nothing elsewhere on your machine. The repo contains no `.env` file and needs none.
If port 3000 is busy: `$env:PORT=3100; npm run start` and open http://localhost:3100.

## Optional: re-run the data pipeline (not needed for the demo)

Requires the official ICARE data repo cloned with Git LFS (large download).

```powershell
cd pipeline
pip install -r requirements.txt
python 01_ldrrmf.py C:\path\to\ICARE-2026-Policy-Hackathon ..\app_data
python 02_flood_board.py C:\path\to\ICARE-2026-Policy-Hackathon ..\app_data
```

The map layer is built by a third script, run the same way:

```powershell
python 03_project_map.py C:\path\to\ICARE-2026-Policy-Hackathon ..\public\data ..\app_data
```

Optional reproducibility check of the registry-vintage figures quoted in the README (writes `app_data\registry_vintage.json`; the app does not read it):

```powershell
python 04_registry_vintage.py C:\path\to\ICARE-2026-Policy-Hackathon ..\app_data
```

An optional fifth script rebuilds the map's land outline from the public-domain Natural Earth file (`pip install shapely` first):

```powershell
python 05_outline.py C:\path\to\ne_10m_admin_1_states_provinces.geojson ..\app_data
```

Text file: nouveau_main.py
Latest content with line numbers:
1	from fastapi import FastAPI
2	from fastapi.staticfiles import StaticFiles
3	from fastapi.responses import FileResponse
4	import os
5	
6	app = FastAPI()
7	
8	HTDOCS_PATH = "/home/eduskile/htdocs"
9	
10	app.mount("/assets", StaticFiles(directory=f"{HTDOCS_PATH}/assets"), name="assets")
11	app.mount("/img", StaticFiles(directory=f"{HTDOCS_PATH}/img"), name="img")
12	app.mount("/thumbnails", StaticFiles(directory=f"{HTDOCS_PATH}/thumbnails"), name="thumbnails")
13	
14	@app.get("/favicon.ico")
15	async def favicon():
16	    return FileResponse(f"{HTDOCS_PATH}/favicon.ico")
17	
18	@app.get("/{full_path:path}")
19	async def serve_spa(full_path: str):
20	    file_path = os.path.join(HTDOCS_PATH, full_path)
21	    if os.path.isfile(file_path):
22	        return FileResponse(file_path)
23	    return FileResponse(f"{HTDOCS_PATH}/index.html")
24	
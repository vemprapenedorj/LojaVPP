$brainDir = "C:\Users\Rafael\.gemini\antigravity-ide\brain\1dcf0f98-344e-4724-a24f-fd4f2dcdb229"
$dest = "F:\Github\Amostra - Loja\assets\prints-whatsapp"
$publicDest = "F:\Github\Amostra - Loja\public\prints-whatsapp"

New-Item -ItemType Directory -Force -Path $dest | Out-Null
New-Item -ItemType Directory -Force -Path $publicDest | Out-Null

$hero = Get-ChildItem -Path $brainDir -Filter "hero_section_*.png" | Select-Object -First 1
$cat = Get-ChildItem -Path $brainDir -Filter "categories_section_*.png" | Select-Object -First 1
$feat = Get-ChildItem -Path $brainDir -Filter "featured_products_*.png" | Select-Object -First 1
$grid = Get-ChildItem -Path $brainDir -Filter "catalog_grid_*.png" | Select-Object -First 1
$prod = Get-ChildItem -Path $brainDir -Filter "product_detail_*.png" | Select-Object -First 1
$cart = Get-ChildItem -Path $brainDir -Filter "cart_page_*.png" | Select-Object -First 1

if ($hero) { Copy-Item $hero.FullName -Destination "$dest\01-banner-principal-hero.png" -Force }
if ($cat) { Copy-Item $cat.FullName -Destination "$dest\02-categorias-colecao.png" -Force }
if ($feat) { Copy-Item $feat.FullName -Destination "$dest\03-destaques-produtos.png" -Force }
if ($grid) { Copy-Item $grid.FullName -Destination "$dest\04-catalogo-completo.png" -Force }
if ($prod) { Copy-Item $prod.FullName -Destination "$dest\05-pagina-detalhe-produto.png" -Force }
if ($cart) { Copy-Item $cart.FullName -Destination "$dest\06-carrinho-whatsapp.png" -Force }

Copy-Item "$dest\*" -Destination $publicDest -Recurse -Force
Get-ChildItem -Path $dest

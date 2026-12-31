$brainDir = "C:\Users\Rafael\.gemini\antigravity-ide\brain\1dcf0f98-344e-4724-a24f-fd4f2dcdb229"
$dest = "F:\Github\Amostra - Loja\assets\prints-whatsapp"
$publicDest = "F:\Github\Amostra - Loja\public\prints-whatsapp"

$hero = Get-ChildItem -Path $brainDir -Filter "mobile_hero_*.png" | Select-Object -First 1
$cat = Get-ChildItem -Path $brainDir -Filter "mobile_categories_*.png" | Select-Object -Last 1
$feat = Get-ChildItem -Path $brainDir -Filter "mobile_featured_*.png" | Select-Object -Last 1
$contact = Get-ChildItem -Path $brainDir -Filter "mobile_contact_*.png" | Select-Object -Last 1
$catPage = Get-ChildItem -Path $brainDir -Filter "mobile_catalog_*.png" | Select-Object -First 1
$prod = Get-ChildItem -Path $brainDir -Filter "mobile_product_detail_*.png" | Select-Object -Last 1
$cart = Get-ChildItem -Path $brainDir -Filter "mobile_cart_*.png" | Select-Object -Last 1

if ($hero) { Copy-Item $hero.FullName -Destination "$dest\mobile-01-hero-banner.png" -Force }
if ($cat) { Copy-Item $cat.FullName -Destination "$dest\mobile-02-categorias.png" -Force }
if ($feat) { Copy-Item $feat.FullName -Destination "$dest\mobile-03-destaques-produtos.png" -Force }
if ($contact) { Copy-Item $contact.FullName -Destination "$dest\mobile-04-contato-sobre.png" -Force }
if ($catPage) { Copy-Item $catPage.FullName -Destination "$dest\mobile-05-catalogo-grade.png" -Force }
if ($prod) { Copy-Item $prod.FullName -Destination "$dest\mobile-06-produto-detalhe.png" -Force }
if ($cart) { Copy-Item $cart.FullName -Destination "$dest\mobile-07-carrinho-whatsapp.png" -Force }

Copy-Item "$dest\mobile-*.png" -Destination $publicDest -Force
Get-ChildItem -Path $dest

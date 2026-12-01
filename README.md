# Budżet weselny bez niespodzianek

Statyczna strona sprzedażowa w katalogu `site`. Nie wymaga instalacji zależności ani kompilacji.

## Lokalny podgląd

Z katalogu repozytorium uruchom:

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
```

Lokalnie otwórz `http://localhost:3000`. Na maszynie Codex Cloud użyj skonfigurowanego podglądu HTTP na porcie 3000.

## Włączenie sprzedaży

1. Utwórz produkt cyfrowy w Naffy lub Easycart. Przekaż pełny PDF wyłącznie platformie i skonfiguruj sposób dostawy kupującym.
2. W pliku `site/sprzedaz.js` wklej adres HTTPS koszyka w polu `linkKoszyka`. Uzupełnij też cenę w PLN jako liczbę, rzeczywisty opis dostawy, dane sprzedawcy, e-mail i adresy HTTPS do dokumentów. Dopóki brakuje któregoś pola, przycisk w sekcji oferty kieruje do komunikatu demonstracyjnego.
3. Na Netlify wskaż repozytorium z projektem. Plik `netlify.toml` ustawia katalog publikacji na `site`. Możesz też opublikować sam katalog `site` na innym hostingu statycznym.
4. Przed udostępnieniem sprawdź cenę w koszyku i przeprowadź test płatności oraz dostawy zgodnie z narzędziami platformy.

W katalogu publikacji są tylko grafiki z okładką i stronami 2, 14 i 23 oraz zdjęcia aranżacyjne. Pełny PDF przechowuj poza repozytorium i hostingiem statycznym.

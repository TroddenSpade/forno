# Forno — Pizza at home

A responsive, dependency-free pizza dough calculator and recipe book.

- Seven styles: Neapolitan, classic Italian, Sicilian, Tonda Romana, New York, Chicago deep dish, and Detroit.
- Dough quantities calculated using baker's percentages.
- Adjustable pizza count, size, hydration, fermentation time, and yeast type.
- Complete ingredients and step-by-step methods for every style.
- Decorative city and region maps behind every dough recipe header.
- A searchable, filterable menu of 14 famous pizza topping combinations.
- Printable dough recipes and tick-off ingredient lists.

## Run locally

No build step is needed. Open `index.html`, or serve the folder with:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages

The site is deployed from the root of the `main` branch. `CNAME` configures the custom domain **forno.parsasam.ir**. For the domain to resolve, create a DNS `CNAME` record pointing `forno` to `TroddenSpade.github.io`.

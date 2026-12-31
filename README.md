# Sakay Bataan

An independent, mobile-first directory of published bus routes serving Bataan, with links to operator schedules and ticket pages.

Live site: https://lakbaysignal27.github.io/sakay-bataan/ · Public repository: https://github.com/lakbaysignal27/sakay-bataan

Sakay Bataan is a community project, not a bus operator or government service. The operators’ public pages list routes, but this site has no dependable live departure, bus location, fare, seat inventory, or service disruption feed. A listed route does not confirm that a bus is running today. Check the operator or terminal before travelling.

## Data and updates

- **Bataan Transit:** its [destinations and trip schedule page](https://www.bataantransitph.com/destinations) lists Balanga–Cubao, Mariveles–Avenida, and Mariveles–La Union with route stops. Its [ticket page](https://www.bataantransitph.com/book-tickets) is linked for current trip information.
- **Genesis Transport:** its [official route page](https://www.genesistransportserviceinc.com/) lists Balanga and Mariveles routes to terminals and destinations including Avenida, Baguio, Pasay, Cubao, Clark Airport, and PITX. The site links to its booking provider where available.
- GitHub Actions checks the operator pages every six hours for expected route text and publishes the check time. This is a source availability and listing check, not live trip tracking.
- The route finder respects listed direction and stop order. Passenger reports open a GitHub issue for maintainer review; they are not automatically published as facts.

No paid service or API key is required. GitHub Pages hosts the static site. Scheduled checks can be delayed, and a website check cannot guarantee bus service. Operators may change routes and schedules without this tracker knowing immediately.

## Local checks

Node.js 22 or newer is required. No package installation is needed.

```sh
node --test
node scripts/update.mjs
node scripts/build.mjs
```

The build output is `_site/`. The software is MIT licensed. Operator pages and ticket providers keep their own terms.

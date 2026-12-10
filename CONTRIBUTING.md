# Bijdragen

Dit project werkt met **GitFlow**. Alle wijzigingen gaan via een pull request en moeten door de CI komen.

## Branches

| Branch      | Doel                               | Komt van  | Gaat naar          |
| ----------- | ---------------------------------- | --------- | ------------------ |
| `main`      | Productie; elke release is een tag | –         | –                  |
| `develop`   | Integratie van afgeronde features  | –         | –                  |
| `feature/*` | Nieuwe functionaliteit             | `develop` | `develop`          |
| `release/*` | Release voorbereiden (bijv. `1.2`) | `develop` | `main` + `develop` |
| `hotfix/*`  | Spoedfix voor productie            | `main`    | `main` + `develop` |

`main` en `develop` zijn beschermd: er kan niet direct op gepusht worden, een PR is verplicht en de check **CI** moet groen zijn.

## Mergen

- **feature → develop**: _Squash and merge_ (één commit per feature).
- **release/hotfix → main**: _Create a merge commit_. Niet squashen: dan delen `main` en `develop` geen historie meer en krijg je bij de volgende release conflicten.
- **main → develop** (terugmergen na release/hotfix): _Create a merge commit_.

Rebase-merge staat uit in de repo-instellingen.

## Werkwijze

### Feature

```bash
git switch develop && git pull
git switch -c feature/korte-omschrijving
# ... werk, commit ...
git push -u origin feature/korte-omschrijving
gh pr create --base develop
```

### Release

```bash
git switch develop && git pull
git switch -c release/1.2
# alleen nog fixes en versie-ophoging op deze branch
git push -u origin release/1.2
gh pr create --base main --title "Release 1.2.0"
```

Na het mergen van de PR naar `main`:

```bash
git switch main && git pull
git tag -a v1.2.0 -m "v1.2.0"
git push origin v1.2.0
```

De tag start de workflow **Release**: die controleert dat de tag op `main` staat, draait de CI opnieuw en maakt een GitHub Release met automatisch gegenereerde release notes.

Merge daarna `main` terug naar `develop` via een PR (`gh pr create --base develop --head main`).

### Hotfix

Net als een release, maar vanaf `main`: `git switch -c hotfix/1.2.1 main`, PR naar `main`, taggen (`v1.2.1`) en terugmergen naar `develop`.

## Versienummers

[Semantic Versioning](https://semver.org): `vMAJOR.MINOR.PATCH`. Tags hebben altijd de vorm `vX.Y.Z`.

## CI

De workflow `.github/workflows/ci.yml` draait op elke PR naar `main`, `develop`, `release/**` en `hotfix/**`, en op pushes naar `main` en `develop`. Hij voert uit:

1. `vp check`: linting en formatting
2. `pnpm run check-types`: TypeScript
3. `pnpm run build`: build van alle apps

Lokaal draai je hetzelfde met `pnpm run check && pnpm run build`.

De CI gebruikt placeholder-waarden voor de env-variabelen; de build maakt geen verbinding met de database.

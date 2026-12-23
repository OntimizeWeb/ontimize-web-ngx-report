## 18.0.0 (2026-12-23)
> [!NOTE]
> First stable release for **Angular 18**. This entry summarizes the changes since version `15.1.0`; the detail of each pre-release is kept below, from `18.0.0-next.0` to `18.0.0-next.1`.

> [!IMPORTANT]
> This version requires `ontimize-web-ngx` `18.0.0` or higher and contains breaking changes. Read the migration guide of the framework before updating from version 15:
> 👉 [MIGRATION_GUIDE.md](https://github.com/OntimizeWeb/ontimize-web-ngx/blob/18.x.x/MIGRATION_GUIDE.md)

### Features
* **Angular 18**: Migration to Angular 18.2, Angular Material 18.2 and TypeScript 5.5 ([#272](https://github.com/OntimizeWeb/ontimize-web-ngx-report/pull/272), [#273](https://github.com/OntimizeWeb/ontimize-web-ngx-report/pull/273), [#274](https://github.com/OntimizeWeb/ontimize-web-ngx-report/pull/274))
* **standalone**: All the report components are now standalone. `OReportModule` is still the entry point of the library: it registers the report services (`OREPORT_PROVIDERS`) and loads the translations.
* **Report on-demand**: New `O_REPORT_ON_DEMAND_SERVICE` injection token to replace the service used to generate the reports on demand (`OReportService` or `JSONAPIReportService`).
* **Report store**: New `O_REPORT_STORE_SERVICE` injection token to replace the report store service (`OReportStoreService` or `JSONAPIReportStoreService`).
* **services**: `JSONAPIReportService` and `JSONAPIReportStoreService` are exported from the public API, so they can be extended.
* **icons**: `report-on-demand` and `o-report-viewer` use Material icons instead of the Ontimize icons.
* **layout**: The templates no longer use `@angular/flex-layout`. They use the `o-flex-*` CSS classes of `ontimize-web-ngx`.

### Bug Fixes
* Fixes for applications already using `18.0.0-next.1`:
  * **Report on-demand**: The `Clear` and `Preview` buttons of the side panel are shown in a single row again. The default Material 3 paddings did not leave room for both.
  * **Report on-demand**: The column width field of the style dialog has a label.

### Breaking Changes
* **dependencies**:
  * Angular 18.2, Node.js 20 or higher and `ontimize-web-ngx` 18.0.0 or higher are required.
  * `ngx-extended-pdf-viewer` has been updated from 18.0.0-beta.0 to 21 and `ngx-skeleton-loader` from 7 to 9. If your application uses them directly, update them to the same versions.

---

## 18.0.0-next.1 (2026-10-29)

### Features
* **Report on-demand**: new `O_REPORT_ON_DEMAND_SERVICE` injection token to replace the service used to generate the reports on demand (`OReportService` or `JSONAPIReportService`).
* **Report store**: new `O_REPORT_STORE_SERVICE` injection token to replace the report store service (`OReportStoreService` or `JSONAPIReportStoreService`).
* `JSONAPIReportService` and `JSONAPIReportStoreService` are now exported from the public API so they can be extended.

## 18.0.0-next.0 (2026-05-05)
> [!NOTE]
> This version requires `ontimize-web-ngx` version `18.0.0-next.0` or higher and `Angular` version `18.2.0` or higher.

### Features
* **Migration**: migrated library to Angular 18 — updated all Angular packages to `^18.2.0`, ng-packagr to `^18.2.0`, TypeScript to `~5.5.4` ([ca610ae](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/ca610ae), [85ab82d](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/85ab82d), [013de54](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/013de54))
* **Standalone**: migrated all 10 components to `standalone: true` ([013de54](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/013de54))
* **Control flow**: migrated all templates from `*ngIf`/`*ngFor`/`*ngSwitch` to Angular 17+ control flow syntax (`@if`/`@for`/`@switch`) ([85ab82d](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/85ab82d))
* **Flex-layout**: removed `@angular/flex-layout` and `@ngbracket/ngx-layout` — replaced with CSS utility classes from `ontimize-web-ngx` ([013de54](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/013de54))
* **inject()**: migrated `Injector.get()` calls to `inject()` function in 5 components ([013de54](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/013de54))

### Bug Fixes
* **Icons**: replaced Ontimize icons with Material icons in `report-on-demand` and `o-report-viewer` templates ([5418420](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/5418420))

### BREAKING CHANGES
* Requires Angular `^18.2.0` and `ontimize-web-ngx ^18.0.0-next.0`
* `@angular/flex-layout` and `@ngbracket/ngx-layout` are no longer dependencies
* All components are now `standalone` — `OReportModule` still exports them for backwards compatibility

### DEPENDENCY UPDATES
* **Updated**: `@angular/*` `^18.2.0`
* **Updated**: `ng-packagr` `^18.2.0`
* **Updated**: `typescript` `~5.5.4`
* **Updated**: `ontimize-web-ngx` `^18.0.0-next.0`
* **Updated**: `ngx-extended-pdf-viewer` `^21.0.0`
* **Updated**: `ngx-skeleton-loader` `^9.0.0`
* **Removed**: `@angular/flex-layout`, `@ngbracket/ngx-layout`

## 15.1.0 (2025-08-06)
> [!NOTE]
> This version requires `ontimize-web-ngx` version `15.6.0` or higher.

### Feature
* Full adaptation to [JSON:API](https://jsonapi.org/) specification for improved interoperability. ([c4bcd60](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/c4bcd60)) Closes [#1525](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/#1525)

### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@15.6.0

## 15.1.0-next.4 (2025-07-30)
* Use `FactoryUtil` instance of `Util`

## 15.1.0-next.3 (2025-04-30)
* Merge 15.0.4

## 15.1.0-next.2 (2025-04-16)
* Replaced `oReportsTranslate` with `oTranslate`

## 15.1.0-next.1 (2025-04-30)
### Features
* Merge 15.0.1 to 15.0.3
* Added configuration support for `report`, `reportStore`, and `reportParameter` services

## 15.1.0-next.0 (2025-03-25)
### Features
Adapt to JSON API

## 15.0.4 (2025-05-15)
### Bug Fixes
* **Report on demand:** Added the path parameter to the function that retrieves the name of the functions, ensuring consistency with the report generation process where this parameter was already being used ([6a49228](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/6a49228)) Closes [#260](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/260)

## 15.0.3 (2024-12-10)
### Bug Fixes
* **Report on demand:** Fixed bug that prevented the preview button from being activated when a stored configuration was loaded ([d759c0b](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/d759c0b)) Closes [#246](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/246)

## 15.0.2 (2024-12-02)
### Bug Fixes
* **Report on demand:** Protected the preview button from multiple clicks ([a1072c7](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/a1072c7)) Closes [#241](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/241)

## 15.0.1 (2024-04-10)

> [!NOTE]
> In this version, the bugfixes of version [8.4.2](#842-2024-04-10) were integrated

## 8.4.2 (2024-04-10)
### Bug Fixes
* **Injectors and providers:** Solved problems with injectors and providers when application was built with aot=true ([c82eb4e](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/c82eb4e821b92b2f49fae6765b513e5dc2ba673d)) Closes [#223](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/223)

> [!NOTE]
> For using Ontimize Web Report services properly, it is necessary to add `OREPORT_PROVIDERS` into your modules (it can be into app.module or just the module that is using OReportModule)
```ts
import { OREPORT_PROVIDERS, OReportModule } from 'ontimize-web-ngx-report';

@NgModule({
  imports: [
    OntimizeWebModule,
    OReportModule
  ],
  providers: [
    ...OREPORT_PROVIDERS
  ]
})
```

## 15.0.0 (2024-03-27)
> [!NOTE]
> In this version, the features and bugfixes of version [8.3.0](#830-2024-01-02), [8.3.1](#831-2024-01-24), [8.3.2](#832-2024-01-25), [8.4.0](#840-2024-03-15) and [8.4.1](#841-2024-03-18) were integrated

## 8.4.1 (2024-03-18)
### Bug Fixes
* **Report detail component:** Changed scope of Report Store service into ReportDetailComponent constructor ([4f43e37](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/4f43e370a2c7295a0e56262c1ec6bb399c4b28b2))


## 8.4.0 (2024-03-15)
### BREAKING CHANGES
* Modified the API for filling reports when using parameters. Now all primitive types are considered when using Jasper parameters. ([6c64162](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/6c64162)) Closes [#190](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/190)

The method fillReport now has the following signature:

```ts
public fillReport(uuid: string, reportStoreParam: OReportStoreParam, entity?: string, _sqltypes?: Object): Observable<any>
```

Where:

* uuid: a string representing the unique identifier of the report.
* reportStoreParam: an object of type OReportStoreParam containing the parameters needed to fill the report. This object has two optional properties:
  * filters: an object of type OFilterParameter representing the filters to be applied to the report.
  * parameters: an array of objects of type OReportStoreParamValue containing the values of the report parameters. Each object in this array has the following properties:
    * name: a string representing the name of the parameter.
    * value: the value of the parameter.
    * sqlType: (optional) a number representing the SQL type of the parameter.

## 8.3.2 (2024-01-25)
### Bug Fixes
* Fixed bug caused by incorrect import of the OReportSkeletonComponent ([cb1b3fe](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/cb1b3fe)) Closes [#197](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/197)

## 8.3.1 (2024-01-24)
### Bug Fixes
* **Report on demand:** Fixed bug that prevents groups from being cleaned ([c6e7cb5](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/c6e7cb5)) Closes [#184](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/184)
* **Report store:**
  * Added skeleton to report viewer to solved bug while report was not loaded ([b62a6ef](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/b62a6ef)) Closes [#185](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/185)
  * Modified the report window style ([832296c](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/832296c)) Closes [#188](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/188)
  * Fixed bug with service provider ([7f64ecc](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/7f64ecc)) Closes [#191](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/191)

## 8.3.0 (2024-01-02)
### Features
* New injection token **O_REPORT_DATA_SERVICE** that allows to override report data provider for customizing report parameters when report on demand
* **Report on demand:** : New boolean renderer in which you can set the true/false value that you want to render in the report on demand ([95306fa](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/95306fa)) Closes [#172](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/172)

### DEPENDENCY AND PEER-DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@8.14.6

## 15.0.0-beta.1 (2023-11-08)
### Bug Fixes
* **Report on demand:** Fixed bug that causes a vertical scroll ([afceb5f](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/afceb5f))Closes[#163](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/163)
* Replaced matLine directive by matListItemTitle and matListItemLine ([d651851](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/d651851))Closes[#158](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/158)
* Added subscriptSizing='dynamic' in mat-form-field. This will not reserve spacing for the subscript below the mat-form-field.([372dd97](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/372dd97))Closes[#159](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/159).
* Added dark mode ([39bbe5a](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/39bbe5a))Closes[#150](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/150).
* Fixed bug that makes the menu button disappear ([e9cfc9a](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/e9cfc9a))Closes[#148](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/148).

## 15.0.0-beta.0 (2023-09-29)
### Features
* Migration to Angular 15.
* Migration to Angular Material 15.


## 8.2.2 (2023-11-30)
### Features
* **Report on demand:**  Added title as column name ([c0a45cc](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/c0a45cc)) Closes [#167](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/167)

## 8.2.1 (2023-10-26)
### Bug Fixes
* **Report on demand:** Modified columns so that they don't allow action type columns to be included in reports([d8e5b91](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/d8e5b91)) Closes [#145](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/145)

## 8.2.0 (2023-07-28)
### Features
* **Report on demand:** Modified the parameters to allow the creation of reports on-demand from the filtered data of the table ([8637180](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/8637180)) Closes [#132](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/132)

## 8.1.1 (2023-01-31)
### Bug Fixes
* Fixing compatibility with globstars in script `copy-files` ([913775b](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/913775b))

## 8.1.0 (2022-12-29)
### Features
* Modified the report window style ([087c0c3](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/087c0c3)) Closes [#92](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/92)
* Changed the style of the window title ([1306d65](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/1306d65)) Closes [#91](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/91)
* Modified the style of the configuration menu ([01af193](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/01af193)) Closes[#97](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/97)
### Bug Fixes
* Modified preferences system by adding the type attribute ([7fb3ffc](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/7fb3ffc)) Closes [#95](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/95)
* Included ngx-extended-pdf-viewer/assets/ files in the library ([60989a9](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/60989a9)) Closes [#101](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/101)

## 8.0.2 (2022-10-25)
### Bug Fixes
* Made breaking change in `mat-error` component ([d5f82fe](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/d5f82fe)) Closes [#84](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/84)

### DEPENDENCY UPDATES
Updated: ontimize-web-ngx@8.8.0

## 8.0.1 (2022-07-15)
### Bug Fixes
  * Fixed error when the table has an additional column defined that is not defined in columns ([79d2068](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/79d2068)) Closes [#73](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/73)
  * Fixed that the path is not sent when creating a report ([b25c6c7](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/b25c6c7))

## 8.0.0 (2022-07-04)
### Features
  * **Report on demand:** Added new feature that allow you to create reports on demand from table data ([bb6287ad](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/bb6287ad)) Closes [#793](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/793)
  * Export OReportRoutingModule module ([9e2eb672](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/9e2eb672)) Closes [#69](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/69)
### Bug Fixes
  * Fix image type columns not being available to generate the on-demand report ([9ed1724](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/9ed1724)) Closes [#66](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/66)
  * Fix image type columns not being available to generate the on-demand report ([297050e](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/297050e)) Closes [#68](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/68)
  * Fix to service type columns not being rendered when grouping ([7e434cc](https://github.com/OntimizeWeb/ontimize-web-ngx-report/commit/7e434cc)) Closes [#70](https://github.com/OntimizeWeb/ontimize-web-ngx-report/issues/70)

## 8.0.0-rc.0 (2022-06-22)
### Features
* **build:** initial version with following features:
  * displaying stored reports
  * creating reports on demand from tables

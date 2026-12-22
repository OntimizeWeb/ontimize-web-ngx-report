import { ReportTranslateService } from './../services/report-translate.service';
import { Injector } from '@angular/core';
import { _getInjectionTokenValue, FactoryUtil, O_REPORT_SERVICE, Util } from 'ontimize-web-ngx';

import { IReportDataProvider } from '../interfaces/report-data-provider.interface';
import { JSONAPIReportStoreService } from '../services/jsonapi-report-store.service';
import { JSONAPIReportService } from '../services/jsonapi-report.service';
import { OAlertService } from '../services/o-alert.service';
import { OReportRequestArgumentsAdapter } from '../services/o-report-request-argument.adapter';
import { OReportResponseAdapter } from '../services/o-report-response.adapter';
import { O_REPORT_STORE_SERVICE, OReportStoreService } from '../services/o-report-store.service';
import { O_REPORT_ON_DEMAND_SERVICE, OReportService } from '../services/o-report.service';
import { O_REPORT_DATA_SERVICE } from '../services/ontimize-report-data-base-provider.service';
import { OntimizeReportDataProvider } from '../services/ontimize-report-data-provider.service';
import { OntimizeReportService } from '../services/ontimize-report.service';


export function reportDataFactory(injector: Injector): IReportDataProvider {
  const provider = _getInjectionTokenValue(O_REPORT_DATA_SERVICE, injector);
  const service = Util.createServiceInstance(provider, injector);
  if (Util.isDefined(service)) {
    return service;
  } else {
    return new OntimizeReportDataProvider(injector);
  }
}

/**
 * Creates a new instance of the report on demand service.
 */
export function getReportOnDemandServiceProvider(injector: Injector): OReportService | JSONAPIReportService {
  const serviceClass = _getInjectionTokenValue(O_REPORT_ON_DEMAND_SERVICE, injector);
  const service = Util.createServiceInstance(serviceClass, injector);
  if (Util.isDefined(service)) {
    return service;
  }
  return FactoryUtil.isJsonApiService(injector) ? new JSONAPIReportService(injector) : new OReportService(injector);
}

/**
 * Creates a new instance of the report store service.
 */
export function getReportStoreServiceProvider(injector: Injector): OReportStoreService | JSONAPIReportStoreService {
  const serviceClass = _getInjectionTokenValue(O_REPORT_STORE_SERVICE, injector);
  const service = Util.createServiceInstance(serviceClass, injector);
  if (Util.isDefined(service)) {
    return service;
  }
  return FactoryUtil.isJsonApiService(injector) ? new JSONAPIReportStoreService(injector) : new OReportStoreService(injector);
}

export const OREPORT_PROVIDERS: any = [
  { provide: O_REPORT_SERVICE, useClass: OntimizeReportService },
  { provide: OReportService, useFactory: getReportOnDemandServiceProvider, deps: [Injector] },
  { provide: OReportStoreService, useFactory: getReportStoreServiceProvider, deps: [Injector] },
  {
    provide: OntimizeReportDataProvider,
    useFactory: reportDataFactory,
    deps: [Injector]
  },
  OAlertService,
  OReportResponseAdapter,
  OReportRequestArgumentsAdapter,
  ReportTranslateService
];

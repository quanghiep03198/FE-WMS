// #region Vietnamese dictionary

// #endregion

// #region Chinese dictionary
import cn_ns_auth from './cn/ns_auth.i18n'
import cn_ns_common from './cn/ns_common.i18n'
import cn_ns_company from './cn/ns_company.i18n'
import cn_ns_dashboard from './cn/ns_dashboard.i18n'
import cn_ns_delivery from './cn/ns_delivery.i18n'
import cn_ns_erp from './cn/ns_erp.i18n'
import cn_ns_inoutbound from './cn/ns_inoutbound.i18n'
import cn_ns_packing from './cn/ns_packing.i18n'
import cn_ns_preference from './cn/ns_preference.i18n'
import cn_ns_rfid from './cn/ns_rfid.i18n'
import cn_ns_validation from './cn/ns_validation.i18n'
import cn_ns_warehouse from './cn/ns_warehouse.i18n'
// #endregion

// #region English dictionary
import en_ns_auth from './en/ns_auth.i18n'
import en_ns_common from './en/ns_common.i18n'
import en_ns_company from './en/ns_company.i18n'
import en_ns_dashboard from './en/ns_dashboard.i18n'
import en_ns_delivery from './en/ns_delivery.i18n'
import en_ns_erp from './en/ns_erp.i18n'
import en_ns_inoutbound from './en/ns_inoutbound.i18n'
import en_ns_packing from './en/ns_packing.i18n'
import en_ns_preference from './en/ns_preference.i18n'
import en_ns_rfid from './en/ns_rfid.i18n'
import en_ns_validation from './en/ns_validation.i18n'
import en_ns_warehouse from './en/ns_warehouse.i18n'
// #endregion

// #region Khmer dictionary
import km_ns_auth from './km/ns_auth.i18n'
import km_ns_common from './km/ns_common.i18n'
import km_ns_company from './km/ns_company.i18n'
import km_ns_dashboard from './km/ns_dashboard.i18n'
import km_ns_delivery from './km/ns_delivery.i18n'
import km_ns_erp from './km/ns_erp.i18n'
import km_ns_inoutbound from './km/ns_inoutbound.i18n'
import km_ns_packing from './km/ns_packing.i18n'
import km_ns_preference from './km/ns_preference.i18n'
import km_ns_rfid from './km/ns_rfid.i18n'
import km_ns_validation from './km/ns_validation.i18n'
import km_ns_warehouse from './km/ns_warehouse.i18n'
// #region Vietnamese dictionary
import vi_ns_auth from './vi/ns_auth.i18n'
import vi_ns_common from './vi/ns_common.i18n'
import vi_ns_company from './vi/ns_company.i18n'
import vi_ns_dashboard from './vi/ns_dashboard.i18n'
import vi_ns_delivery from './vi/ns_delivery.i18n'
import vi_ns_erp from './vi/ns_erp.i18n'
import vi_ns_inoutbound from './vi/ns_inoutbound.i18n'
import vi_ns_packing from './vi/ns_packing.i18n'
import vi_ns_preference from './vi/ns_preference.i18n'
import vi_ns_rfid from './vi/ns_rfid.i18n'
import vi_ns_validation from './vi/ns_validation.i18n'
import vi_ns_warehouse from './vi/ns_warehouse.i18n'

// #endregion

export const resources = {
	vi: {
		ns_auth: vi_ns_auth,
		ns_common: vi_ns_common,
		ns_company: vi_ns_company,
		ns_dashboard: vi_ns_dashboard,
		ns_delivery: vi_ns_delivery,
		ns_erp: vi_ns_erp,
		ns_inoutbound: vi_ns_inoutbound,
		ns_packing: vi_ns_packing,
		ns_preference: vi_ns_preference,
		ns_rfid: vi_ns_rfid,
		ns_validation: vi_ns_validation,
		ns_warehouse: vi_ns_warehouse
	},
	en: {
		ns_auth: en_ns_auth,
		ns_common: en_ns_common,
		ns_company: en_ns_company,
		ns_dashboard: en_ns_dashboard,
		ns_delivery: en_ns_delivery,
		ns_erp: en_ns_erp,
		ns_inoutbound: en_ns_inoutbound,
		ns_packing: en_ns_packing,
		ns_preference: en_ns_preference,
		ns_rfid: en_ns_rfid,
		ns_validation: en_ns_validation,
		ns_warehouse: en_ns_warehouse
	},
	cn: {
		ns_auth: cn_ns_auth,
		ns_common: cn_ns_common,
		ns_company: cn_ns_company,
		ns_dashboard: cn_ns_dashboard,
		ns_delivery: cn_ns_delivery,
		ns_erp: cn_ns_erp,
		ns_inoutbound: cn_ns_inoutbound,
		ns_packing: cn_ns_packing,
		ns_preference: cn_ns_preference,
		ns_rfid: cn_ns_rfid,
		ns_validation: cn_ns_validation,
		ns_warehouse: cn_ns_warehouse
	},
	km: {
		ns_auth: km_ns_auth,
		ns_common: km_ns_common,
		ns_company: km_ns_company,
		ns_dashboard: km_ns_dashboard,
		ns_delivery: km_ns_delivery,
		ns_erp: km_ns_erp,
		ns_inoutbound: km_ns_inoutbound,
		ns_packing: km_ns_packing,
		ns_preference: km_ns_preference,
		ns_rfid: km_ns_rfid,
		ns_validation: km_ns_validation,
		ns_warehouse: km_ns_warehouse
	}
}

export type Resources = typeof resources.en

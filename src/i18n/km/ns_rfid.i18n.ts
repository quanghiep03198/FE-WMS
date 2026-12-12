export default {
	descriptions: {
		deduplicate_epc: 'ការពារការស្កេន EPC ស្ទួនដែលបានរក្សាទុកក្នុងប្រព័ន្ធពីមុន។',
		device_name: 'ឈ្មោះតែមួយគត់សម្រាប់សម្គាល់ស្ថានីយក្នុងប្រព័ន្ធផលិតកម្ម។',
		device_sn: 'លេខស៊េរីជាធម្មតាមាននៅលើស្លាកខាងក្រោយឧបករណ៍។',
		device_type: 'ជ្រើសរើសប្រភេទឧបករណ៍ ដើម្បីកំណត់រចនាសម្ព័ន្ធសមស្រប។',
		dialog_form: 'សូមបំពេញព័ត៌មានខាងក្រោម ដើម្បីបន្ថែម ឬធ្វើបច្ចុប្បន្នភាពព័ត៌មានឧបករណ៍ RFID ក្នុងប្រព័ន្ធ។',
		rfid_device_management: 'គ្រប់គ្រងឧបករណ៍ RFID ដែលប្រើក្នុងឃ្លាំង។'
	},
	fields: {
		device_name: 'ឈ្មោះឧបករណ៍',
		device_sn: 'លេខស៊េរីឧបករណ៍',
		device_type: 'ប្រភេទឧបករណ៍',
		last_used_time: 'ពេលវេលាប្រើប្រាស់ចុងក្រោយ',
		station_no: 'លេខស្ថានីយ'
	},
	labels: {
		device: 'ឧបករណ៍'
	},
	no_sync_process: 'មិនមានដំណើរការធ្វើសមកាលកម្មកំពុងដំណើរការទេ',
	placeholders: {
		search_epc: 'ស្កេន ឬវាយ EPC ដើម្បីស្វែងរក...'
	},
	reader_settings_form: {
		description: 'អ្នកអាចកំណត់ព័ត៌មានបណ្តាញរបស់ឧបករណ៍អាន ដូចជាអាសយដ្ឋាន IP ដើម្បីធានាការតភ្ជាប់ និងដំណើរការត្រឹមត្រូវ។',
		reader_ant: {
			description: 'ជ្រើសរើសលេខអង់តែនដែលត្រូវប្រើសម្រាប់អានស្លាក RFID។',
			label: 'អង់តែន'
		},
		reader_ip: {
			description: 'បញ្ចូលអាសយដ្ឋាន IP របស់ឧបករណ៍អាន RFID។ វាត្រូវមានទម្រង់អាសយដ្ឋាន IPv4 (ប្រភេទ A) ត្រឹមត្រូវ។',
			label: 'IP ឧបករណ៍អាន'
		},
		reader_power: {
			description: 'កែសម្រួលកម្រិតកម្លាំងឧបករណ៍អាន RFID (5-30 dBm)។ កម្លាំងខ្ពស់អាចបង្កើនចម្ងាយអាន ប៉ុន្តែក៏អាចបង្កការរំខាន។',
			label: 'កម្លាំងឧបករណ៍អាន'
		},
		sync_settings: {
			description: 'ការចុចប៊ូតុង "ធ្វើសមកាលកម្មការកំណត់" នឹងទាញយកការកំណត់ថ្មីបំផុតពីឧបករណ៍អាន RFID។',
			title: 'ធ្វើសមកាលកម្មការកំណត់'
		},
		title: 'ការកំណត់ឧបករណ៍អាន RFID'
	},
	recently_use: 'បានប្រើថ្មីៗ',
	rfid_agent_connection_failure: {
		description: 'សូមប្រាកដថាកុំព្យូទ័ររបស់អ្នកបានដំឡើង និងកំពុងដំណើរការ RFID Agent ហើយការកំណត់ឧបករណ៍ RFID ទាំងអស់ត្រឹមត្រូវ។',
		title: 'មិនអាចភ្ជាប់ទៅ RFID Agent បានទេ'
	},
	status: {
		scannable: 'អាចស្កេនបាន',
		scanned: 'បានស្កេន',
		unscannable: 'មិនអាចស្កេនបាន',
		unscanned: 'មិនទាន់ស្កេន'
	},
	sync_data_steps: {
		step_1: 'ផ្ទៀងផ្ទាត់ API របស់ Deckers',
		step_2: 'ទាញយកបញ្ជាទិញ និងទិន្នន័យ EPC របស់ Deckers',
		step_3: 'ធ្វើបច្ចុប្បន្នភាពទិន្នន័យ EPC',
		step_4: 'បញ្ចប់កិច្ចការ'
	},
	titles: {
		add_device: 'បន្ថែមឧបករណ៍',
		deduplicate_epc: 'លុប EPC ស្ទួន',
		edit_device: 'កែសម្រួលព័ត៌មានឧបករណ៍',
		rfid_device_management: 'ការគ្រប់គ្រងឧបករណ៍ RFID',
		watching: 'កំពុងតាមដាន'
	},
	use_rfid_device: 'ប្រើឧបករណ៍កាន់ដៃ',
	warning: {
		no_device_selected: 'សូមជ្រើសឧបករណ៍មុនពេលផ្ទុកទិន្នន័យ',
		no_file_selected: 'សូមជ្រើសឯកសារ CSV មុនពេលផ្ទុកទិន្នន័យ'
	}
}

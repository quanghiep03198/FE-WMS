import { UserRole } from '@common/constants/enums'

export default {
	actions: {
		go_to_dashboard: 'Đi đến màn hình chính',
		reset_password: 'Đặt lại mật khẩu'
	},
	descriptions: {
		confirm_reset_password: 'Xác nhận đặt lại mật khẩu cho tài khoản <strong>{{username}}</strong>?',
		create_user: 'Điền thông tin bên dưới để tạo tài khoản mới.',
		page_description: 'Quản lý thông tin tài khoản và thiết lập vai trò để kiểm soát quyền truy cập hệ thống.',
		password_reset: 'Mật khẩu mới của {{username}}. Hãy sao chép trước khi đóng hộp thoại.',
		role_helper_text: 'Vai trò sẽ quyết định các tính năng người dùng có thể sử dụng.',

		update_user: 'Cập nhật thông tin và quyền hạn của người dùng hiện tại'
	},
	fields: {
		display_name: 'Tên hiển thị',
		email: 'Email',
		employee_code: 'Mã nhân viên',
		is_online: 'Trạng thái hoạt động',
		joined_system_date: 'Ngày tham gia hệ thống',
		last_login_at: 'Lần đăng nhập cuối',
		password: 'Mật khẩu',
		role: 'Vai trò',
		username: 'Tài khoản'
	},
	labels: {
		forgot_password: 'Quên mật khẩu?',
		logged_in_with: 'Đã đăng nhập vào',
		remember_account: 'Ghi nhớ tài khoản'
	},
	notification: {
		authenticate_failed: 'Xác thực tài khoản thất bại',
		authenticate_success: 'Đã xác thực tài khoản',
		current_password_incorrect: 'Mật khẩu hiện tại không chính xác',
		login_failed: 'Đăng nhập thất bại',
		login_success: 'Đăng nhập thành công',
		logout_failed: 'Đăng xuất thất bại',
		logout_success: 'Đã đăng xuất',
		password_copied: 'Đã sao chép mật khẩu',
		password_copy_failed: 'Không thể sao chép mật khẩu',
		session_expired: 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại',
		viewonly: 'Bạn hiện đang ở chế độ chỉ xem. Quyền chỉnh sửa đã bị hạn chế.'
	},
	profile: {
		change_password: 'Đổi mật khẩu',
		change_password_to_access: 'Thay đổi mật khẩu để truy cập vào tài khoản của bạn',
		company: 'Công ty',
		current_password: 'Mật khẩu hiện tại',
		display_name: 'Tên hiển thị',
		email: 'Email',
		new_password: 'Mật khẩu mới',
		public_profile: 'Thông tin tài khoản',
		save_changes: 'Lưu thay đổi',
		this_will_be: 'Các thông tin này sẽ được hiển thị trên hồ sơ của bạn',
		update_password: 'Cập nhật mật khẩu'
	},
	roles: {
		[UserRole.ADMIN]: 'Quản trị viên',
		[UserRole.DG_WAREHOUSE_STAFF]: 'Nhân viên kho B',
		[UserRole.FG_WAREHOUSE_STAFF]: 'Nhân viên KTP',
		[UserRole.IE_STAFF]: 'Nhân viên XNK',
		[UserRole.INDUSTRIAL_ENGINEERING_STAFF]: 'Nhân viên IE',

		[UserRole.MANAGER]: 'Quản lý',
		[UserRole.SECURITY_GUARD]: 'Bảo vệ'
	},
	steps: {
		select_department: 'Chọn đơn vị công tác',
		verify_account: 'Xác thực tài khoản'
	},
	texts: {
		description: 'Nhập tài khoản, mật khẩu và chọn bộ phận đang công tác để truy cập vào hệ thống',
		end_to_end_workflows: 'Quy trình khép kín',
		full_digitization: 'Số hóa toàn diện',
		qr_code_verification: 'Xác thực mã QR',
		qr_code_verification_description: 'Quét mã QR trên thẻ nhân viên của bạn để xác thực tài khoản.',
		supply_chain_description:
			'Số hóa toàn bộ quy trình nhập kho, xuất kho và quản lý tồn kho trên một nền tảng duy nhất. Kiểm soát chính xác từng công đoạn và nâng cao hiệu quả chuỗi cung ứng.',
		title: 'Đăng nhập vào hệ thống'
	},
	titles: {
		create_user: 'Thêm người dùng mới',
		page_title: 'Quản lý Người dùng & Phân quyền',
		password_reset: 'Đã đặt lại mật khẩu',
		update_user: 'Cập nhật thông tin'
	},
	validation: {
		password_incorrect: 'Mật khẩu hiện tại không đúng',
		password_length: 'Mật khẩu phải từ 6 ký tự trở lên',
		require_account: 'Vui lòng nhập tài khoản',
		require_company: 'Vui lòng chọn đơn vị công tác',
		require_password: 'Vui lòng nhập mật khẩu'
	}
} as const

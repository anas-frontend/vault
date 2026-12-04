import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiKey, FiLock } from 'react-icons/fi'
import AuthHeader from '../../components/common/AuthHeader'
import AuthCard from '../../components/common/AuthCard'
import AuthFooter from '../../components/common/AuthFooter'
import EmailRow from '../../components/common/EmailRow'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { PATHS } from '../../constants/paths'

function ResetPasswordPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = location.state?.email || 'your email'

  const formik = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    onSubmit: (values) => {
      console.log(values)
      navigate(PATHS.login)
    },
  })

  return (
    <>
      <AuthHeader
        icon={<FiKey />}
        badge="Security Verification"
        title="Reset Your Password"
        subtitle="Enter your 6-digit OTP code and choose a new secure password for your vault."
      />
      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-vault-md">
          <EmailRow
            email={email}
            action={
              <span className="flex items-center gap-vault-xs text-vault-2xs font-vault-medium text-vault-success">
                <FiCheckCircle />
                Verified Email
              </span>
            }
          />
          <Input
            label="New password"
            name="password"
            type="password"
            icon={<FiLock />}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
          <Input
            label="Confirm new password"
            name="confirmPassword"
            type="password"
            icon={<FiLock />}
            placeholder="Repeat your new password"
            autoComplete="new-password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
          />
          <Button type="submit">
            <FiKey />
            Reset Password
          </Button>
        </form>
        <AuthFooter
          text="Remember your credentials?"
          linkText="Sign In"
          to={PATHS.login}
        />
      </AuthCard>
    </>
  )
}

export default ResetPasswordPage

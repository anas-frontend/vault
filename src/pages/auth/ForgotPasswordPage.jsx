import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { FiArrowRight, FiKey, FiMail, FiSend } from 'react-icons/fi'
import AuthHeader from '../../components/common/AuthHeader'
import AuthCard from '../../components/common/AuthCard'
import BackLink from '../../components/common/BackLink'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { PATHS } from '../../constants/paths'

function ForgotPasswordPage() {
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    onSubmit: (values) => {
      console.log(values)
      navigate(PATHS.otp, { state: { email: values.email } })
    },
  })

  return (
    <>
      <AuthHeader
        icon={<FiKey />}
        badge="Password Recovery"
        title="Reset your password"
        subtitle="Forgot your password? Enter your email address and we will send you a 6-digit verification code to reset it."
      />
      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-vault-md">
          <Input
            label="Registered email"
            name="email"
            type="email"
            icon={<FiMail />}
            placeholder="you@domain.com"
            autoComplete="email"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
          <Button type="submit">
            <FiSend />
            Send Verification Code
            <FiArrowRight />
          </Button>
        </form>
        <BackLink to={PATHS.login}>Back to Sign In</BackLink>
      </AuthCard>
    </>
  )
}

export default ForgotPasswordPage

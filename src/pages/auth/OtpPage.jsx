import { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import { useLocation, useNavigate } from 'react-router-dom'
import { FiArrowRight, FiCheckCircle, FiUserCheck } from 'react-icons/fi'
import AuthHeader from '../../components/common/AuthHeader'
import AuthCard from '../../components/common/AuthCard'
import BackLink from '../../components/common/BackLink'
import EmailRow from '../../components/common/EmailRow'
import OtpInput from '../../components/ui/OtpInput'
import Button from '../../components/ui/Button'
import TextLink from '../../components/ui/TextLink'
import { PATHS } from '../../constants/paths'

function OtpPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = location.state?.email || 'your email'
  const [seconds, setSeconds] = useState(60)

  useEffect(() => {
    if (seconds === 0) return
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  const formik = useFormik({
    initialValues: {
      otp: ['', '', '', '', '', ''],
    },
    onSubmit: (values) => {
      console.log({ otp: values.otp.join('') })
      navigate(PATHS.resetPassword, { state: { email } })
    },
  })

  const handleResend = () => {
    console.log('resend code')
    setSeconds(60)
  }

  return (
    <>
      <AuthHeader
        icon={<FiUserCheck />}
        badge="Identity Verification"
        title="Enter verification code"
        subtitle="We sent a 6-digit confirmation code to your email. Enter it below to verify your identity."
      />
      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-vault-md">
          <EmailRow
            email={email}
            action={<TextLink to={PATHS.forgotPassword}>Change</TextLink>}
          />
          <p className="text-center text-vault-2xs font-vault-medium uppercase tracking-wider text-vault-text-secondary">
            6-digit security code
          </p>
          <OtpInput
            value={formik.values.otp}
            onChange={(next) => formik.setFieldValue('otp', next)}
          />
          <div className="bg-vault-input border border-vault-border rounded-vault-md py-vault-sm text-center text-vault-xs text-vault-text-secondary">
            Didn't get a code?{' '}
            {seconds > 0 ? (
              <>
                Resend in{' '}
                <span className="font-vault-semibold text-vault-text">
                  00:{String(seconds).padStart(2, '0')}
                </span>
              </>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="font-vault-semibold text-vault-link hover:underline cursor-pointer"
              >
                Resend
              </button>
            )}
          </div>
          <Button type="submit">
            <FiCheckCircle />
            Verify & Continue
            <FiArrowRight />
          </Button>
        </form>
        <BackLink to={PATHS.forgotPassword}>Back to Request Code</BackLink>
      </AuthCard>
    </>
  )
}

export default OtpPage

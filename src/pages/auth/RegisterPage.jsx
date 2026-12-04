import { useFormik } from 'formik'
import { FiLock, FiMail, FiStar, FiUser, FiUserPlus } from 'react-icons/fi'
import AuthHeader from '../../components/common/AuthHeader'
import AuthCard from '../../components/common/AuthCard'
import AuthFooter from '../../components/common/AuthFooter'
import SocialButtons from '../../components/common/SocialButtons'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import Checkbox from '../../components/ui/Checkbox'
import { PATHS } from '../../constants/paths'

function RegisterPage() {
  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agree: false,
    },
    onSubmit: (values) => {
      console.log(values)
    },
  })

  return (
    <>
      <AuthHeader
        icon={<FiStar />}
        badge="Free Vault Account"
        title="Create your account"
        subtitle="Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault."
      />
      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-vault-md">
          <Input
            label="Full name"
            name="fullName"
            icon={<FiUser />}
            placeholder="Sarah Connor"
            autoComplete="name"
            value={formik.values.fullName}
            onChange={formik.handleChange}
          />
          <Input
            label="Email address"
            name="email"
            type="email"
            icon={<FiMail />}
            placeholder="you@domain.com"
            autoComplete="email"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            icon={<FiLock />}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
          <Input
            label="Confirm password"
            name="confirmPassword"
            type="password"
            icon={<FiLock />}
            placeholder="Repeat your password"
            autoComplete="new-password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
          />
          <Checkbox
            name="agree"
            checked={formik.values.agree}
            onChange={formik.handleChange}
          >
            I agree to LinkVault's{' '}
            <span className="font-vault-semibold text-vault-text underline">
              Terms of Service
            </span>{' '}
            and{' '}
            <span className="font-vault-semibold text-vault-text underline">
              Privacy Policy
            </span>
          </Checkbox>
          <Button type="submit">
            <FiUserPlus />
            Create Account
          </Button>
        </form>
        <SocialButtons text="Or sign up with" />
        <AuthFooter
          text="Already have an account?"
          linkText="Sign in"
          to={PATHS.login}
          arrow
        />
      </AuthCard>
    </>
  )
}

export default RegisterPage

import { useNavigate, useRouter } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

/**
 * 展示 401 未授权错误页。
 *
 * @author Ti
 * @returns 未授权错误页
 */
export function UnauthorisedError() {
  const navigate = useNavigate()
  const { history } = useRouter()
  return (
    <div className='h-svh'>
      <div className='m-auto flex h-full w-full flex-col items-center justify-center gap-2'>
        <h1 className='text-[7rem] leading-tight font-bold'>401</h1>
        <span className='font-medium'>未授权</span>
        <p className='text-center text-muted-foreground'>
          请使用有效凭据登录后 <br /> 再访问此资源。
        </p>
        <div className='mt-6 flex gap-4'>
          <Button variant='outline' onClick={() => history.go(-1)}>
            返回
          </Button>
          <Button onClick={() => navigate({ to: '/' })}>回到首页</Button>
        </div>
      </div>
    </div>
  )
}

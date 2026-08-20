import { useNavigate, useRouter } from '@tanstack/react-router'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type GeneralErrorProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 是否仅展示精简文案，不显示状态码与操作按钮 */
  minimal?: boolean
}

/**
 * 展示 500 通用错误页。
 *
 * @author Ti
 * @param props 组件属性
 * @param props.className 可选，附加到根容器的样式类
 * @param props.minimal 可选，为 true 时隐藏状态码与导航按钮，默认 false
 * @returns 通用错误页
 */
export function GeneralError({
  className,
  minimal = false,
}: GeneralErrorProps) {
  const navigate = useNavigate()
  const { history } = useRouter()
  return (
    <div className={cn('h-svh w-full', className)}>
      <div className='m-auto flex h-full w-full flex-col items-center justify-center gap-2'>
        {!minimal && (
          <h1 className='text-[7rem] leading-tight font-bold'>500</h1>
        )}
        <span className='font-medium'>出错了</span>
        <p className='text-center text-muted-foreground'>
          抱歉给您带来不便。 <br /> 请稍后再试。
        </p>
        {!minimal && (
          <div className='mt-6 flex gap-4'>
            <Button variant='outline' onClick={() => history.go(-1)}>
              返回
            </Button>
            <Button onClick={() => navigate({ to: '/' })}>回到首页</Button>
          </div>
        )}
      </div>
    </div>
  )
}

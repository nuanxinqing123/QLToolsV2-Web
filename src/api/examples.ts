/**
 * API 使用示例
 * 
 * 这个文件包含了各种 API 调用的实际使用示例，
 * 可以作为开发参考或者复制到实际项目中使用。
 */

import { api, type LoginRequest, type AddEnvRequest } from './index'

/**
 * 认证相关示例
 */
export class AuthExamples {
  /**
   * 完整的登录流程示例
   */
  static async loginFlow() {
    try {
      // 1. 获取验证码
      const captchaResponse = await api.auth.getCaptcha()
      console.log('验证码获取成功:', captchaResponse.data)

      // 2. 用户登录
      const loginData: LoginRequest = {
        username: 'admin',
        password: 'password123',
        captcha_id: captchaResponse.data.captcha_id,
        captcha_code: '1234' // 用户输入的验证码
      }

      const loginResponse = await api.auth.login(loginData)
      console.log('登录成功:', loginResponse.data)

      return loginResponse.data
    } catch (error) {
      console.error('登录流程失败:', error)
      throw error
    }
  }

  /**
   * 注册流程示例
   */
  static async registerFlow() {
    try {
      // 1. 获取验证码
      const captchaResponse = await api.auth.getCaptcha()

      // 2. 用户注册
      const registerResponse = await api.auth.register({
        username: 'newuser',
        password: 'newpassword123',
        captcha_id: captchaResponse.data.captcha_id,
        captcha_code: '5678'
      })

      console.log('注册成功:', registerResponse.data)
      return registerResponse.data
    } catch (error) {
      console.error('注册失败:', error)
      throw error
    }
  }

  /**
   * 登出示例
   */
  static async logoutFlow() {
    try {
      const response = await api.auth.logout()
      console.log('登出成功:', response.data)
      
      // 清除本地存储的令牌（拦截器会自动处理）
      return response.data
    } catch (error) {
      console.error('登出失败:', error)
      throw error
    }
  }
}

/**
 * CDK 管理示例
 */
export class CDKExamples {
  /**
   * CDK 完整管理流程示例
   */
  static async cdkManagementFlow() {
    try {
      // 1. 批量生成 CDK
      const batchResponse = await api.cdk.addBatch({
        count: 10,
        use_count: 5
      })
      console.log('批量生成 CDK 成功:', batchResponse.data)

      // 2. 获取 CDK 列表
      const listResponse = await api.cdk.getList({
        page: 1,
        page_size: 10,
        is_enable: true
      })
      console.log('CDK 列表:', listResponse.data)

      // 3. 更新第一个 CDK
      if (listResponse.data.list.length > 0) {
        const firstCDK = listResponse.data.list[0]
        await api.cdk.update({
          id: firstCDK.id,
          key: firstCDK.key,
          count: firstCDK.count + 5,
          is_enable: true
        })
        console.log('CDK 更新成功')
      }

      // 4. 切换 CDK 状态
      if (listResponse.data.list.length > 1) {
        const secondCDK = listResponse.data.list[1]
        await api.cdk.toggleStatus({
          id: secondCDK.id,
          is_enable: !secondCDK.is_enable
        })
        console.log('CDK 状态切换成功')
      }

      return listResponse.data
    } catch (error) {
      console.error('CDK 管理流程失败:', error)
      throw error
    }
  }

  /**
   * 单个 CDK 添加示例
   */
  static async addSingleCDK() {
    try {
      const response = await api.cdk.add({
        key: `CDK_${Date.now()}`,
        count: 10
      })
      console.log('CDK 添加成功:', response.data)
      return response.data
    } catch (error) {
      console.error('CDK 添加失败:', error)
      throw error
    }
  }
}

/**
 * 环境变量管理示例
 */
export class EnvExamples {
  /**
   * 环境变量完整管理流程示例
   */
  static async envManagementFlow() {
    try {
      // 1. 创建环境变量
      const envData: AddEnvRequest = {
        name: 'JD_COOKIE',
        mode: 1,
        quantity: 100,
        cdk_limit: 1,
        enable_key: true,
        is_auto_env_enable: true,
        is_prompt: true,
        prompt_content: '请输入京东Cookie',
        prompt_level: 'info',
        regex: '^pt_key=.*pt_pin=.*$',
        regex_update: '^pt_key=.*pt_pin=.*$',
        remarks: '京东Cookie环境变量'
      }

      const createResponse = await api.env.add(envData)
      console.log('环境变量创建成功:', createResponse.data)

      // 2. 获取环境变量列表
      const listResponse = await api.env.getList({
        page: 1,
        page_size: 10,
        name: 'JD',
        is_enable: true
      })
      console.log('环境变量列表:', listResponse.data)

      // 3. 获取单个环境变量详情
      if (listResponse.data.list.length > 0) {
        const envId = listResponse.data.list[0].id
        const envDetail = await api.env.get(envId)
        console.log('环境变量详情:', envDetail.data)

        // 4. 获取环境变量关联的面板
        const panelsResponse = await api.env.getPanels(envId)
        console.log('关联面板:', panelsResponse.data)
      }

      return createResponse.data
    } catch (error) {
      console.error('环境变量管理流程失败:', error)
      throw error
    }
  }

  /**
   * 环境变量与面板绑定示例
   */
  static async bindEnvToPanels() {
    try {
      // 假设环境变量 ID 为 1，绑定到面板 1, 2, 3
      const response = await api.env.updatePanels({
        env_id: 1,
        panel_ids: [1, 2, 3]
      })
      console.log('面板绑定成功:', response.data)
      return response.data
    } catch (error) {
      console.error('面板绑定失败:', error)
      throw error
    }
  }
}

/**
 * 面板管理示例
 */
export class PanelExamples {
  /**
   * 面板完整管理流程示例
   */
  static async panelManagementFlow() {
    try {
      // 1. 测试面板连接
      const testData = {
        url: 'http://localhost:5700',
        client_id: 'your_client_id',
        client_secret: 'your_client_secret'
      }

      const testResponse = await api.panel.testConnection(testData)
      console.log('面板连接测试:', testResponse.data)

      if (testResponse.data.success) {
        // 2. 添加面板
        const addResponse = await api.panel.add({
          name: '本地测试面板',
          ...testData
        })
        console.log('面板添加成功:', addResponse.data)

        // 3. 获取面板列表
        const listResponse = await api.panel.getList({
          page: 1,
          page_size: 10,
          is_enable: true
        })
        console.log('面板列表:', listResponse.data)

        // 4. 刷新面板 Token
        if (listResponse.data.list.length > 0) {
          const panelId = listResponse.data.list[0].id
          const tokenResponse = await api.panel.refreshToken({ id: panelId })
          console.log('Token 刷新成功:', tokenResponse.data)
        }

        return addResponse.data
      }
    } catch (error) {
      console.error('面板管理流程失败:', error)
      throw error
    }
  }
}

/**
 * 插件管理示例
 */
export class PluginExamples {
  /**
   * 插件完整管理流程示例
   */
  static async pluginManagementFlow() {
    try {
      // 1. 测试插件脚本
      const testScript = `
        // 插件测试脚本
        function processEnvValue(value) {
          console.log('处理环境变量:', value);
          return value.toUpperCase();
        }
        
        // 返回处理后的值
        return processEnvValue(envValue || 'test');
      `

      const testResponse = await api.plugin.test({
        script_content: testScript,
        test_env_value: 'hello world'
      })
      console.log('插件测试结果:', testResponse.data)

      if (testResponse.data.success) {
        // 2. 创建插件
        const createResponse = await api.plugin.create({
          name: '环境变量处理插件',
          description: '用于处理环境变量的示例插件',
          version: '1.0.0',
          author: 'admin',
          script_content: testScript,
          trigger_event: 'before_submit',
          priority: 100,
          execution_timeout: 5000
        })
        console.log('插件创建成功:', createResponse.data)

        // 3. 绑定插件到环境变量
        await api.plugin.bindToEnv({
          plugin_id: createResponse.data.id,
          env_id: 1, // 假设环境变量 ID 为 1
          config: JSON.stringify({ enabled: true }),
          execution_order: 1
        })
        console.log('插件绑定成功')

        // 4. 获取插件执行日志
        const logsResponse = await api.plugin.getExecutionLogs({
          page: 1,
          page_size: 10,
          plugin_id: createResponse.data.id
        })
        console.log('插件执行日志:', logsResponse.data)

        return createResponse.data
      }
    } catch (error) {
      console.error('插件管理流程失败:', error)
      throw error
    }
  }
}

/**
 * 公开接口示例
 */
export class OpenAPIExamples {
  /**
   * 公开接口使用流程示例
   */
  static async openAPIFlow() {
    try {
      // 1. 获取在线服务列表
      const servicesResponse = await api.open.getOnlineServices()
      console.log('在线服务列表:', servicesResponse.data)

      if (servicesResponse.data.list.length > 0) {
        const firstService = servicesResponse.data.list[0]

        // 2. 计算剩余位置
        const slotsResponse = await api.open.calculateAvailableSlots(firstService.id)
        console.log('剩余位置:', slotsResponse.data)

        // 3. 检查 CDK（如果需要）
        if (firstService.enable_key) {
          const cdkResponse = await api.open.checkCDK({
            key: 'CDK123456'
          })
          console.log('CDK 检查结果:', cdkResponse.data)

          if (cdkResponse.data.valid) {
            // 4. 提交变量
            const submitResponse = await api.open.submitVariable({
              env_id: firstService.id,
              value: 'your_environment_variable_value',
              key: 'CDK123456',
              remarks: '通过公开接口提交'
            })
            console.log('变量提交结果:', submitResponse.data)
            return submitResponse.data
          }
        } else {
          // 不需要 CDK 直接提交
          const submitResponse = await api.open.submitVariable({
            env_id: firstService.id,
            value: 'your_environment_variable_value',
            remarks: '通过公开接口提交'
          })
          console.log('变量提交结果:', submitResponse.data)
          return submitResponse.data
        }
      }
    } catch (error) {
      console.error('公开接口流程失败:', error)
      throw error
    }
  }
}

/**
 * 综合示例：完整的应用场景
 */
export class ComprehensiveExamples {
  /**
   * 完整的管理员操作流程
   */
  static async adminWorkflow() {
    try {
      console.log('开始管理员工作流程...')

      // 1. 登录
      const loginResult = await AuthExamples.loginFlow()
      console.log('✅ 登录成功')

      // 2. 创建 CDK
      const cdkResult = await CDKExamples.addSingleCDK()
      console.log('✅ CDK 创建成功')

      // 3. 添加面板
      const panelResult = await PanelExamples.panelManagementFlow()
      console.log('✅ 面板配置成功')

      // 4. 创建环境变量
      const envResult = await EnvExamples.envManagementFlow()
      console.log('✅ 环境变量创建成功')

      // 5. 创建并配置插件
      const pluginResult = await PluginExamples.pluginManagementFlow()
      console.log('✅ 插件配置成功')

      console.log('🎉 管理员工作流程完成')
      return {
        login: loginResult,
        cdk: cdkResult,
        panel: panelResult,
        env: envResult,
        plugin: pluginResult
      }
    } catch (error) {
      console.error('❌ 管理员工作流程失败:', error)
      throw error
    }
  }

  /**
   * 完整的用户提交流程
   */
  static async userSubmitWorkflow() {
    try {
      console.log('开始用户提交工作流程...')

      // 1. 获取在线服务
      const services = await api.open.getOnlineServices()
      console.log('✅ 获取在线服务成功')

      if (services.data.list.length === 0) {
        throw new Error('没有可用的在线服务')
      }

      const targetService = services.data.list[0]

      // 2. 检查剩余位置
      const slots = await api.open.calculateAvailableSlots(targetService.id)
      console.log('✅ 剩余位置检查完成:', slots.data)

      if (slots.data.available_slots <= 0) {
        throw new Error('没有可用位置')
      }

      // 3. 如果需要 CDK，先检查
      let cdkKey = undefined
      if (targetService.enable_key) {
        const cdkCheck = await api.open.checkCDK({ key: 'CDK123456' })
        if (!cdkCheck.data.valid) {
          throw new Error('CDK 无效')
        }
        cdkKey = 'CDK123456'
        console.log('✅ CDK 验证通过')
      }

      // 4. 提交变量
      const submitResult = await api.open.submitVariable({
        env_id: targetService.id,
        value: 'pt_key=example_key;pt_pin=example_pin;',
        key: cdkKey,
        remarks: '用户提交的环境变量'
      })
      console.log('✅ 变量提交成功:', submitResult.data)

      console.log('🎉 用户提交工作流程完成')
      return submitResult.data
    } catch (error) {
      console.error('❌ 用户提交工作流程失败:', error)
      throw error
    }
  }
}

/**
 * 错误处理示例
 */
export class ErrorHandlingExamples {
  /**
   * 带错误处理的 API 调用示例
   */
  static async apiCallWithErrorHandling() {
    try {
      // 尝试获取不存在的环境变量
      const response = await api.env.get(99999)
      console.log('环境变量信息:', response.data)
    } catch (error: any) {
      // 处理不同类型的错误
      if (error.response?.status === 404) {
        console.log('环境变量不存在')
      } else if (error.response?.status === 401) {
        console.log('需要重新登录')
        // 可以触发重新登录流程
      } else {
        console.error('未知错误:', error.message)
      }
    }
  }

  /**
   * 批量操作错误处理示例
   */
  static async batchOperationWithErrorHandling() {
    const results = []
    const errors = []

    const operations = [
      () => api.cdk.add({ key: 'CDK1', count: 10 }),
      () => api.cdk.add({ key: 'CDK2', count: 10 }),
      () => api.cdk.add({ key: 'CDK3', count: 10 }),
    ]

    for (const [index, operation] of operations.entries()) {
      try {
        const result = await operation()
        results.push(result)
        console.log(`操作 ${index + 1} 成功:`, result.data)
      } catch (error) {
        errors.push({ index: index + 1, error })
        console.error(`操作 ${index + 1} 失败:`, error)
      }
    }

    return { results, errors }
  }
}

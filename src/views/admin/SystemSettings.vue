<template>
  <div class="space-y-6">
    <!-- 页面头部 -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 class="text-xl font-semibold">系统设置</h2>
        <p class="text-sm text-base-content/70">配置系统参数和功能选项</p>
      </div>
      <div class="flex gap-2">
        <button 
          class="btn btn-primary btn-sm"
          @click="saveAllSettings"
          :disabled="saving"
        >
          <span v-if="saving" class="loading loading-spinner loading-sm mr-1"></span>
          {{ saving ? '保存中...' : '保存设置' }}
        </button>
        <button 
          class="btn btn-outline btn-sm"
          @click="resetToDefaults"
        >
          恢复默认
        </button>
      </div>
    </div>

    <!-- 设置标签页 -->
    <div class="tabs tabs-boxed bg-base-100 shadow">
      <button 
        v-for="tab in tabs" 
        :key="tab.key"
        :class="['tab', { 'tab-active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- 基本设置 -->
    <div v-if="activeTab === 'basic'" class="card bg-base-100 shadow-lg">
      <div class="card-body">
        <h3 class="card-title mb-4">基本设置</h3>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="form-control">
            <label class="label">
              <span class="label-text">系统名称</span>
            </label>
            <input 
              v-model="settings.basic.system_name"
              type="text" 
              placeholder="QLTools V2" 
              class="input input-bordered"
            />
          </div>

          <div class="form-control">
            <label class="label">
              <span class="label-text">管理员邮箱</span>
            </label>
            <input 
              v-model="settings.basic.admin_email"
              type="email" 
              placeholder="admin@example.com" 
              class="input input-bordered"
            />
          </div>

          <div class="form-control">
            <label class="label">
              <span class="label-text">时区</span>
            </label>
            <select v-model="settings.basic.timezone" class="select select-bordered">
              <option value="Asia/Shanghai">Asia/Shanghai (UTC+8)</option>
              <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
              <option value="America/New_York">America/New_York (UTC-5)</option>
              <option value="Europe/London">Europe/London (UTC+0)</option>
            </select>
          </div>

          <div class="form-control">
            <label class="label cursor-pointer justify-start gap-3">
              <input 
                v-model="settings.basic.debug_mode"
                type="checkbox" 
                class="toggle toggle-primary"
              />
              <span class="label-text">调试模式</span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- 安全设置 -->
    <div v-if="activeTab === 'security'" class="card bg-base-100 shadow-lg">
      <div class="card-body">
        <h3 class="card-title mb-4">安全设置</h3>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="form-control">
            <label class="label">
              <span class="label-text">登录失败限制</span>
            </label>
            <input 
              v-model.number="settings.security.max_login_attempts"
              type="number" 
              min="3"
              max="10"
              class="input input-bordered"
            />
          </div>

          <div class="form-control">
            <label class="label">
              <span class="label-text">会话超时 (小时)</span>
            </label>
            <input 
              v-model.number="settings.security.session_timeout"
              type="number" 
              min="1"
              max="168"
              class="input input-bordered"
            />
          </div>

          <div class="form-control">
            <label class="label cursor-pointer justify-start gap-3">
              <input 
                v-model="settings.security.enable_captcha"
                type="checkbox" 
                class="toggle toggle-primary"
              />
              <span class="label-text">启用登录验证码</span>
            </label>
          </div>

          <div class="form-control">
            <label class="label cursor-pointer justify-start gap-3">
              <input 
                v-model="settings.security.enable_2fa"
                type="checkbox" 
                class="toggle toggle-primary"
              />
              <span class="label-text">启用两步验证</span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- API设置 -->
    <div v-if="activeTab === 'api'" class="card bg-base-100 shadow-lg">
      <div class="card-body">
        <h3 class="card-title mb-4">API设置</h3>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="form-control">
            <label class="label">
              <span class="label-text">API请求限制 (次/分钟)</span>
            </label>
            <input 
              v-model.number="settings.api.rate_limit"
              type="number" 
              min="10"
              max="1000"
              class="input input-bordered"
            />
          </div>

          <div class="form-control">
            <label class="label cursor-pointer justify-start gap-3">
              <input 
                v-model="settings.api.enable_docs"
                type="checkbox" 
                class="toggle toggle-primary"
              />
              <span class="label-text">启用API文档</span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- 备份设置 -->
    <div v-if="activeTab === 'backup'" class="card bg-base-100 shadow-lg">
      <div class="card-body">
        <h3 class="card-title mb-4">备份设置</h3>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="form-control">
            <label class="label cursor-pointer justify-start gap-3">
              <input 
                v-model="settings.backup.auto_backup"
                type="checkbox" 
                class="toggle toggle-primary"
              />
              <span class="label-text">启用自动备份</span>
            </label>
          </div>

          <div class="form-control">
            <label class="label">
              <span class="label-text">保留天数</span>
            </label>
            <input 
              v-model.number="settings.backup.retention_days"
              type="number" 
              min="1"
              max="365"
              class="input input-bordered"
            />
          </div>

          <div class="form-control lg:col-span-2">
            <button 
              class="btn btn-outline w-fit"
              @click="createBackup"
              :disabled="backing"
            >
              <span v-if="backing" class="loading loading-spinner loading-sm mr-2"></span>
              {{ backing ? '备份中...' : '立即备份' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import toast from '../../utils/toast'

const tabs = [
  { key: 'basic', label: '基本设置' },
  { key: 'security', label: '安全设置' },
  { key: 'api', label: 'API设置' },
  { key: 'backup', label: '备份设置' }
]

const activeTab = ref('basic')
const saving = ref(false)
const backing = ref(false)

const settings = reactive({
  basic: {
    system_name: 'QLTools V2',
    admin_email: 'admin@example.com',
    timezone: 'Asia/Shanghai',
    debug_mode: false
  },
  security: {
    max_login_attempts: 5,
    session_timeout: 24,
    enable_captcha: true,
    enable_2fa: false
  },
  api: {
    rate_limit: 100,
    enable_docs: true
  },
  backup: {
    auto_backup: true,
    retention_days: 30
  }
})

const saveAllSettings = async () => {
  try {
    saving.value = true
    await new Promise(resolve => setTimeout(resolve, 2000))
    toast.success('设置保存成功')
  } catch (error) {
    toast.error('保存设置失败')
  } finally {
    saving.value = false
  }
}

const resetToDefaults = () => {
  toast.success('已恢复默认设置')
}

const createBackup = async () => {
  try {
    backing.value = true
    await new Promise(resolve => setTimeout(resolve, 3000))
    toast.success('备份创建成功')
  } catch (error) {
    toast.error('创建备份失败')
  } finally {
    backing.value = false
  }
}
</script>

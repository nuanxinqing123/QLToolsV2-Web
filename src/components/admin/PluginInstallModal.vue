<template>
  <dialog :class="['modal', { 'modal-open': show }]">
    <div class="modal-box max-w-lg">
      <!-- 关闭按钮 -->
      <form method="dialog">
        <button 
          class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          @click="closeModal"
        >
          ✕
        </button>
      </form>

      <!-- 标题 -->
      <h3 class="font-bold text-lg mb-6">安装插件</h3>

      <!-- 安装方式选择 -->
      <div class="tabs tabs-boxed mb-6">
        <button 
          :class="['tab', { 'tab-active': installMethod === 'upload' }]"
          @click="installMethod = 'upload'"
        >
          上传文件
        </button>
        <button 
          :class="['tab', { 'tab-active': installMethod === 'url' }]"
          @click="installMethod = 'url'"
        >
          在线安装
        </button>
      </div>

      <!-- 上传文件安装 -->
      <div v-if="installMethod === 'upload'" class="space-y-4">
        <div class="form-control">
          <label class="label">
            <span class="label-text">选择插件文件</span>
          </label>
          <input 
            ref="fileInput"
            type="file" 
            accept=".zip,.tar.gz,.json"
            class="file-input file-input-bordered w-full"
            @change="handleFileSelect"
          />
          <label class="label">
            <span class="label-text-alt">支持 .zip、.tar.gz、.json 格式</span>
          </label>
        </div>

        <!-- 文件信息预览 -->
        <div v-if="selectedFile" class="bg-base-200 rounded-lg p-4">
          <h4 class="font-semibold mb-2">文件信息</h4>
          <div class="text-sm space-y-1">
            <div class="flex justify-between">
              <span>文件名:</span>
              <span>{{ selectedFile.name }}</span>
            </div>
            <div class="flex justify-between">
              <span>大小:</span>
              <span>{{ formatFileSize(selectedFile.size) }}</span>
            </div>
            <div class="flex justify-between">
              <span>类型:</span>
              <span>{{ selectedFile.type || '未知' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 在线安装 -->
      <div v-if="installMethod === 'url'" class="space-y-4">
        <div class="form-control">
          <label class="label">
            <span class="label-text">插件下载地址</span>
          </label>
          <input 
            v-model="downloadUrl"
            type="url" 
            placeholder="https://example.com/plugin.zip" 
            class="input input-bordered"
          />
          <label class="label">
            <span class="label-text-alt">请输入有效的插件下载链接</span>
          </label>
        </div>

        <div class="form-control">
          <button 
            class="btn btn-outline btn-sm w-fit"
            @click="fetchPluginInfo"
            :disabled="!downloadUrl || fetching"
          >
            <span v-if="fetching" class="loading loading-spinner loading-sm mr-2"></span>
            {{ fetching ? '获取中...' : '获取插件信息' }}
          </button>
        </div>

        <!-- 插件信息预览 -->
        <div v-if="pluginInfo" class="bg-base-200 rounded-lg p-4">
          <h4 class="font-semibold mb-2">插件信息</h4>
          <div class="text-sm space-y-1">
            <div class="flex justify-between">
              <span>名称:</span>
              <span>{{ pluginInfo.name }}</span>
            </div>
            <div class="flex justify-between">
              <span>版本:</span>
              <span>{{ pluginInfo.version }}</span>
            </div>
            <div class="flex justify-between">
              <span>作者:</span>
              <span>{{ pluginInfo.author }}</span>
            </div>
            <div class="mt-2">
              <span>描述:</span>
              <p class="mt-1">{{ pluginInfo.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 安装选项 -->
      <div class="space-y-4 mt-6">
        <div class="form-control">
          <label class="label cursor-pointer justify-start gap-3">
            <input 
              v-model="installOptions.autoEnable"
              type="checkbox" 
              class="checkbox checkbox-primary"
            />
            <span class="label-text">安装后自动启用</span>
          </label>
        </div>

        <div class="form-control">
          <label class="label cursor-pointer justify-start gap-3">
            <input 
              v-model="installOptions.overwrite"
              type="checkbox" 
              class="checkbox checkbox-warning"
            />
            <span class="label-text">覆盖已存在的插件</span>
          </label>
        </div>
      </div>

      <!-- 按钮组 -->
      <div class="modal-action">
        <button 
          type="button"
          class="btn btn-ghost"
          @click="closeModal"
        >
          取消
        </button>
        <button 
          type="button"
          class="btn btn-primary"
          @click="installPlugin"
          :disabled="!canInstall || installing"
        >
          <span v-if="installing" class="loading loading-spinner loading-sm"></span>
          {{ installing ? '安装中...' : '安装插件' }}
        </button>
      </div>
    </div>

    <!-- 点击背景关闭 -->
    <form method="dialog" class="modal-backdrop">
      <button @click="closeModal">close</button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import toast from '../../utils/toast'

// Props 和 Emits
interface Props {
  show: boolean
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'success', plugin: any): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// 响应式数据
const installMethod = ref<'upload' | 'url'>('upload')
const selectedFile = ref<File | null>(null)
const downloadUrl = ref('')
const fetching = ref(false)
const installing = ref(false)
const fileInput = ref<HTMLInputElement>()

// 插件信息
const pluginInfo = ref<any>(null)

// 安装选项
const installOptions = reactive({
  autoEnable: true,
  overwrite: false
})

// 计算属性
const canInstall = computed(() => {
  if (installMethod.value === 'upload') {
    return !!selectedFile.value
  } else {
    return !!downloadUrl.value && !!pluginInfo.value
  }
})

/**
 * 处理文件选择
 */
const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0]
  }
}

/**
 * 格式化文件大小
 */
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * 获取插件信息
 */
const fetchPluginInfo = async () => {
  if (!downloadUrl.value) return
  
  try {
    fetching.value = true
    
    // 这里调用API获取插件信息
    // const response = await pluginApi.getInfo(downloadUrl.value)
    
    // 模拟获取插件信息
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    pluginInfo.value = {
      name: '示例插件',
      version: '1.0.0',
      author: 'Plugin Author',
      description: '这是一个示例插件，用于演示插件安装功能。'
    }
    
    toast.success('插件信息获取成功')
  } catch (error) {
    console.error('获取插件信息失败:', error)
    toast.error('获取插件信息失败')
    pluginInfo.value = null
  } finally {
    fetching.value = false
  }
}

/**
 * 安装插件
 */
const installPlugin = async () => {
  try {
    installing.value = true
    
    let newPlugin: any
    
    if (installMethod.value === 'upload' && selectedFile.value) {
      // 上传文件安装
      const formData = new FormData()
      formData.append('file', selectedFile.value)
      formData.append('autoEnable', installOptions.autoEnable.toString())
      formData.append('overwrite', installOptions.overwrite.toString())
      
      // 这里调用API上传安装
      // const response = await pluginApi.installFromFile(formData)
      
      // 模拟安装
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      newPlugin = {
        id: Date.now(),
        name: selectedFile.value.name.replace(/\.[^/.]+$/, ''),
        version: '1.0.0',
        description: '通过文件上传安装的插件',
        author: 'Unknown',
        type: 'extension',
        status: installOptions.autoEnable ? 'enabled' : 'disabled',
        installed_at: new Date().toISOString(),
        has_update: false
      }
    } else if (installMethod.value === 'url' && pluginInfo.value) {
      // 在线安装
      const installData = {
        url: downloadUrl.value,
        autoEnable: installOptions.autoEnable,
        overwrite: installOptions.overwrite
      }
      
      // 这里调用API在线安装
      // const response = await pluginApi.installFromUrl(installData)
      
      // 模拟安装
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      newPlugin = {
        id: Date.now(),
        ...pluginInfo.value,
        type: 'extension',
        status: installOptions.autoEnable ? 'enabled' : 'disabled',
        installed_at: new Date().toISOString(),
        has_update: false
      }
    }
    
    toast.success('插件安装成功')
    emit('success', newPlugin)
  } catch (error: any) {
    console.error('安装插件失败:', error)
    const message = error.response?.data?.msg || '安装插件失败'
    toast.error(message)
  } finally {
    installing.value = false
  }
}

/**
 * 重置表单
 */
const resetForm = () => {
  installMethod.value = 'upload'
  selectedFile.value = null
  downloadUrl.value = ''
  pluginInfo.value = null
  installOptions.autoEnable = true
  installOptions.overwrite = false
  
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

/**
 * 关闭弹窗
 */
const closeModal = () => {
  emit('update:show', false)
  resetForm()
}
</script>

<style scoped>
/* 自定义样式 */
.modal-box {
  max-height: 90vh;
  overflow-y: auto;
}
</style>

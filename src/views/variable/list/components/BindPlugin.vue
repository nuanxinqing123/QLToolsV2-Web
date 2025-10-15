<template>
    <a-modal
        v-model:visible="visibleRef"
        :title="`绑定插件 - ${popData.name || ''}`"
        width="800px"
        @cancel="handleCancel"
        @before-ok="handleBeforeOk"
    >
        <div class="bind-plugin-container">
            <!-- 已绑定插件列表 -->
            <div class="bound-plugins-section">
                <h3>已绑定插件</h3>
                <a-table
                    :data="boundPlugins"
                    :loading="boundLoading"
                    :pagination="false"
                    :bordered="true"
                >
                    <template #columns>
                        <a-table-column title="插件名称" data-index="plugin_name" />
                        <a-table-column title="执行顺序" data-index="execution_order" />
                        <a-table-column title="操作" data-index="operations" :width="100">
                            <template #cell="{ record }">
                                <a-popconfirm
                                    content="确认解绑该插件?"
                                    @ok="handleUnbind(record)"
                                >
                                    <a-button
                                        type="text"
                                        status="danger"
                                        size="small"
                                    >
                                        解绑
                                    </a-button>
                                </a-popconfirm>
                            </template>
                        </a-table-column>
                    </template>
                </a-table>
            </div>

            <a-divider />

            <!-- 可用插件列表 -->
            <div class="available-plugins-section">
                <h3>可用插件</h3>
                <a-space style="margin-bottom: 16px">
                    <a-input
                        v-model="searchName"
                        placeholder="搜索插件名称"
                        style="width: 200px"
                        @change="fetchAvailablePlugins"
                    />
                </a-space>
                <a-table
                    :data="availablePlugins"
                    :loading="availableLoading"
                    :pagination="availablePagination"
                    :bordered="true"
                    @page-change="onAvailablePageChange"
                >
                    <template #columns>
                        <a-table-column title="插件名称" data-index="name" />
                        <a-table-column title="触发事件" data-index="trigger_event">
                            <template #cell="{ record }">
                                <a-tag v-if="record.trigger_event === 'before_submit'" color="blue">提交前</a-tag>
                                <a-tag v-else-if="record.trigger_event === 'after_submit'" color="green">提交后</a-tag>
                                <a-tag v-else-if="record.trigger_event === 'on_error'" color="red">发生错误时</a-tag>
                                <span v-else>{{ record.trigger_event }}</span>
                            </template>
                        </a-table-column>
                        <a-table-column title="状态" data-index="is_enable">
                            <template #cell="{ record }">
                                <a-tag :color="record.is_enable ? '#168cff' : '#f53f3f'">
                                    {{ record.is_enable ? '已启用' : '已禁用' }}
                                </a-tag>
                            </template>
                        </a-table-column>
                        <a-table-column title="操作" data-index="operations" :width="100">
                            <template #cell="{ record }">
                                <a-button
                                    type="text"
                                    size="small"
                                    :disabled="!record.is_enable || isPluginBound(record.id)"
                                    @click="openBindDialog(record)"
                                >
                                    {{ isPluginBound(record.id) ? '已绑定' : '绑定' }}
                                </a-button>
                            </template>
                        </a-table-column>
                    </template>
                </a-table>
            </div>
        </div>

        <!-- 绑定插件配置弹窗 -->
        <a-modal
            v-model:visible="bindDialogVisible"
            title="配置插件绑定"
            @ok="confirmBind"
            @cancel="cancelBind"
        >
            <a-form :model="bindForm" layout="vertical">
                <a-form-item label="插件名称">
                    <a-input :model-value="selectedPlugin?.name" disabled />
                </a-form-item>
                <a-form-item 
                    label="执行顺序" 
                    field="execution_order"
                    :rules="[{ required: true, message: '请输入执行顺序' }]"
                >
                    <a-input-number
                        v-model="bindForm.execution_order"
                        :min="1"
                        :max="999"
                        placeholder="请输入执行顺序（数字越小越先执行）"
                        style="width: 100%"
                    />
                </a-form-item>
                <!-- <a-form-item label="配置参数（可选）">
                    <a-textarea
                        v-model="bindForm.config"
                        placeholder="请输入插件配置参数（JSON格式）"
                        :auto-size="{ minRows: 3, maxRows: 6 }"
                    />
                </a-form-item> -->
            </a-form>
        </a-modal>
    </a-modal>
</template>

<script lang="ts">
import { defineComponent, ref, computed, watch, reactive } from 'vue'
import { Message } from '@arco-design/web-vue'
import {
    getPluginList,
    bindPluginToEnv,
    unbindPluginFromEnv,
    getEnvPlugins,
    type PluginInfo,
    type EnvPluginRelationInfo,
} from '@/api/plugin'

export default defineComponent({
    name: 'BindPlugin',
    props: {
        visible: {
            type: Boolean,
            default: false,
        },
        popData: {
            type: Object,
            default: () => ({}),
        },
    },
    emits: ['update:visible', 'updateData'],
    setup(props, { emit }) {
        const visibleRef = computed({
            get: () => props.visible,
            set: (val) => {
                emit('update:visible', val)
            },
        })

        // 已绑定插件列表
        const boundPlugins = ref<EnvPluginRelationInfo[]>([])
        const boundLoading = ref(false)

        // 可用插件列表
        const availablePlugins = ref<PluginInfo[]>([])
        const availableLoading = ref(false)
        const searchName = ref('')
        const searchTriggerEvent = ref('')
        const availablePagination = reactive({
            current: 1,
            pageSize: 10,
            total: 0,
            showTotal: true,
        })

        // 获取已绑定插件列表
        const fetchBoundPlugins = async () => {
            if (!props.popData.id) return

            boundLoading.value = true
            try {
                const { data } = await getEnvPlugins(props.popData.id)
                boundPlugins.value = data.plugins
            } catch (err) {
                Message.error('获取已绑定插件失败')
            } finally {
                boundLoading.value = false
            }
        }

        // 获取可用插件列表
        const fetchAvailablePlugins = async () => {
            availableLoading.value = true
            try {
                const { data } = await getPluginList({
                    page: availablePagination.current,
                    page_size: availablePagination.pageSize,
                    name: searchName.value || undefined,
                    trigger_event: searchTriggerEvent.value || undefined,
                    is_enable: true,
                })
                availablePlugins.value = data.list
                availablePagination.total = data.total
            } catch (err) {
                Message.error('获取可用插件失败')
            } finally {
                availableLoading.value = false
            }
        }

        // 判断插件是否已绑定
        const isPluginBound = (pluginId: number) => {
            return boundPlugins.value.some(p => p.plugin_id === pluginId)
        }

        // 绑定插件配置弹窗
        const bindDialogVisible = ref(false)
        const selectedPlugin = ref<PluginInfo | null>(null)
        const bindForm = reactive({
            execution_order: 1,
            config: '',
        })

        // 打开绑定配置弹窗
        const openBindDialog = (plugin: PluginInfo) => {
            selectedPlugin.value = plugin
            bindForm.execution_order = 1
            bindForm.config = ''
            bindDialogVisible.value = true
        }

        // 取消绑定
        const cancelBind = () => {
            bindDialogVisible.value = false
            selectedPlugin.value = null
        }

        // 确认绑定
        const confirmBind = async () => {
            if (!selectedPlugin.value) return

            try {
                await bindPluginToEnv({
                    plugin_id: selectedPlugin.value.id,
                    env_id: props.popData.id,
                    execution_order: bindForm.execution_order,
                    config: bindForm.config || undefined,
                })
                Message.success('绑定成功')
                bindDialogVisible.value = false
                selectedPlugin.value = null
                fetchBoundPlugins()
                fetchAvailablePlugins()
            } catch (err) {
                Message.error('绑定失败')
            }
        }

        // 解绑插件
        const handleUnbind = async (plugin: EnvPluginRelationInfo) => {
            try {
                await unbindPluginFromEnv({
                    plugin_id: plugin.plugin_id,
                    env_id: props.popData.id,
                })
                Message.success('解绑成功')
                fetchBoundPlugins()
                fetchAvailablePlugins()
            } catch (err) {
                Message.error('解绑失败')
            }
        }

        // 分页变化
        const onAvailablePageChange = (page: number) => {
            availablePagination.current = page
            fetchAvailablePlugins()
        }

        // 取消
        const handleCancel = () => {
            visibleRef.value = false
        }

        // 确认
        const handleBeforeOk = () => {
            emit('updateData')
            return true
        }

        // 监听弹窗打开
        watch(
            () => props.visible,
            (val) => {
                if (val) {
                    fetchBoundPlugins()
                    fetchAvailablePlugins()
                }
            }
        )

        return {
            visibleRef,
            boundPlugins,
            boundLoading,
            availablePlugins,
            availableLoading,
            availablePagination,
            searchName,
            searchTriggerEvent,
            isPluginBound,
            bindDialogVisible,
            selectedPlugin,
            bindForm,
            openBindDialog,
            cancelBind,
            confirmBind,
            handleUnbind,
            handleCancel,
            handleBeforeOk,
            fetchAvailablePlugins,
            onAvailablePageChange,
        }
    },
})
</script>

<style scoped lang="less">
.bind-plugin-container {
    max-height: 600px;
    overflow-y: auto;

    .bound-plugins-section,
    .available-plugins-section {
        h3 {
            margin-bottom: 12px;
            font-size: 14px;
            font-weight: 600;
        }
    }
}
</style>

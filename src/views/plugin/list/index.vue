<template>
    <div class="container">
        <!-- 创建/编辑插件弹窗 -->
        <CreatePlugin
            v-model:visible="visible"
            :pop-data="popData"
            @updateData="updateData"
        ></CreatePlugin>
        <!-- 测试插件弹窗 -->
        <TestPlugin
            v-model:visible="testVisible"
            :script-content="testScriptContent"
        ></TestPlugin>
        
        <Breadcrumb :items="['插件', '插件列表']" />
        <a-card class="general-card" title="插件列表">
            <!-- 搜索表单 -->
            <a-row>
                <a-col :flex="1">
                    <a-form
                        :model="formModel"
                        :label-col-props="{ span: 6 }"
                        :wrapper-col-props="{ span: 18 }"
                        label-align="left"
                    >
                        <a-row :gutter="16">
                            <a-col :span="8">
                                <a-form-item field="name" label="插件名称">
                                    <a-input
                                        v-model="formModel.name"
                                        placeholder="请输入插件名称"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item field="trigger_event" label="触发事件">
                                    <a-select
                                        v-model="formModel.trigger_event"
                                        placeholder="全部"
                                        allow-clear
                                    >
                                        <a-option value="before_update">更新前</a-option>
                                        <a-option value="after_update">更新后</a-option>
                                        <a-option value="before_delete">删除前</a-option>
                                        <a-option value="after_delete">删除后</a-option>
                                    </a-select>
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item field="is_enable" label="启用状态">
                                    <a-select
                                        v-model="formModel.is_enable"
                                        placeholder="全部"
                                        allow-clear
                                    >
                                        <a-option :value="true">已启用</a-option>
                                        <a-option :value="false">已禁用</a-option>
                                    </a-select>
                                </a-form-item>
                            </a-col>
                        </a-row>
                    </a-form>
                </a-col>
                <a-divider style="height: 84px" direction="vertical" />
                <a-col :flex="'86px'" style="text-align: right">
                    <a-space direction="vertical" :size="18">
                        <a-button type="primary" @click="search">
                            <template #icon>
                                <icon-search />
                            </template>
                            查询
                        </a-button>
                        <a-button @click="reset">
                            <template #icon>
                                <icon-refresh />
                            </template>
                            重置
                        </a-button>
                    </a-space>
                </a-col>
            </a-row>
            <a-divider style="margin-top: 0" />
            
            <!-- 操作按钮 -->
            <a-row style="margin-bottom: 16px">
                <a-col :span="24">
                    <a-space>
                        <a-button type="primary" @click="openPop">
                            新建插件
                        </a-button>
                        <a-popconfirm content="是否确认删除选中的插件?" @ok="batchDelete">
                            <a-button
                                type="primary"
                                status="danger"
                                :disabled="selectedKeys.length === 0"
                            >
                                批量删除
                            </a-button>
                        </a-popconfirm>
                        <a-button
                            type="primary"
                            status="success"
                            :disabled="selectedKeys.length === 0"
                            @click="batchEnable"
                        >
                            批量启用
                        </a-button>
                        <a-button
                            type="primary"
                            :disabled="selectedKeys.length === 0"
                            @click="batchDisable"
                        >
                            批量禁用
                        </a-button>
                    </a-space>
                </a-col>
            </a-row>
            
            <!-- 数据表格 -->
            <a-table
                v-model:selectedKeys="selectedKeys"
                row-key="id"
                :loading="loading"
                :pagination="pagination"
                :data="renderData"
                :bordered="false"
                :row-selection="rowSelection"
                @pageChange="onPageChange"
                @pageSizeChange="onPageSizeChange"
            >
                <template #columns>
                    <a-table-column title="ID" data-index="id" :width="80" />
                    <a-table-column title="插件名称" data-index="name" :width="150" />
                    <a-table-column title="描述" data-index="description" :width="200">
                        <template #cell="{ record }">
                            <a-tooltip :content="record.description" position="top">
                                <div class="text-ellipsis">{{ record.description || '-' }}</div>
                            </a-tooltip>
                        </template>
                    </a-table-column>
                    <a-table-column title="作者" data-index="author" :width="120" />
                    <a-table-column title="版本" data-index="version" :width="100" />
                    <a-table-column title="触发事件" data-index="trigger_event" :width="120">
                        <template #cell="{ record }">
                            <a-tag v-if="record.trigger_event === 'before_update'" color="blue">更新前</a-tag>
                            <a-tag v-else-if="record.trigger_event === 'after_update'" color="green">更新后</a-tag>
                            <a-tag v-else-if="record.trigger_event === 'before_delete'" color="orange">删除前</a-tag>
                            <a-tag v-else-if="record.trigger_event === 'after_delete'" color="red">删除后</a-tag>
                            <span v-else>{{ record.trigger_event }}</span>
                        </template>
                    </a-table-column>
                    <a-table-column title="优先级" data-index="priority" :width="100" />
                    <a-table-column title="超时时间(秒)" data-index="execution_timeout" :width="120" />
                    <a-table-column title="启用状态" data-index="is_enable" :width="120">
                        <template #cell="{ record }">
                            <a-switch
                                :model-value="record.is_enable"
                                @change="(value) => handleToggleStatus(record, value)"
                            />
                        </template>
                    </a-table-column>
                    <a-table-column title="创建时间" data-index="created_at" :width="180" />
                    <a-table-column title="操作" data-index="operations" :width="280" fixed="right">
                        <template #cell="{ record }">
                            <a-button
                                type="text"
                                size="small"
                                @click="goEdit(record)"
                            >
                                编辑
                            </a-button>
                            <a-button
                                type="text"
                                size="small"
                                @click="openTestPop(record)"
                            >
                                测试
                            </a-button>
                            <a-popconfirm
                                content="是否确认删除该插件?"
                                @ok="goDelete(record)"
                            >
                                <a-button
                                    status="danger"
                                    type="text"
                                    size="small"
                                >
                                    删除
                                </a-button>
                            </a-popconfirm>
                        </template>
                    </a-table-column>
                </template>
            </a-table>
        </a-card>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive } from "vue";
import useLoading from "@/hooks/loading";
import {
    getPluginList,
    deletePlugin,
    togglePluginStatus,
    type PluginInfo,
    type PluginListParams,
} from "@/api/plugin";
import { Message } from "@arco-design/web-vue";
import CreatePlugin from "./components/CreatePlugin.vue";
import TestPlugin from "./components/TestPlugin.vue";
import { dateToDateStr } from "@/utils/common";

// 生成表单模型
const generateFormModel = () => {
    return {
        name: "",
        trigger_event: undefined,
        is_enable: undefined,
    };
};

export default defineComponent({
    components: {
        CreatePlugin,
        TestPlugin,
    },
    setup() {
        const { loading, setLoading } = useLoading(true);
        const renderData = ref<PluginInfo[]>([]);
        const formModel = ref(generateFormModel());
        
        // 分页配置
        const basePagination: any = {
            pageSize: 20,
            current: 1,
            total: 0,
            showPageSize: true,
            showTotal: true,
        };
        const pagination = reactive({
            ...basePagination,
        });

        // 获取插件列表数据
        const fetchData = async (
            params: any = {
                current: pagination.current,
                pageSize: pagination.pageSize,
            }
        ) => {
            setLoading(true);
            try {
                const { data } = await getPluginList({
                    page: params.page || params.current,
                    page_size: params.pageSize,
                    name: formModel.value.name || undefined,
                    trigger_event: formModel.value.trigger_event || undefined,
                    is_enable: formModel.value.is_enable,
                });
                
                // 格式化数据
                renderData.value = data.list.map((item: any) => {
                    return {
                        ...item,
                        created_at: dateToDateStr(item.created_at),
                        updated_at: dateToDateStr(item.updated_at),
                    };
                });
                pagination.total = data.total;
            } catch (err) {
                Message.error("获取插件列表失败");
            } finally {
                setLoading(false);
            }
        };

        // 搜索
        const search = () => {
            pagination.current = 1;
            fetchData({
                ...basePagination,
                ...formModel.value,
            } as unknown as PluginListParams);
        };
        
        // 重置搜索
        const reset = () => {
            formModel.value = generateFormModel();
            search();
        };

        // 分页变化
        const onPageChange = (current: number) => {
            pagination.current = current;
            fetchData({ ...pagination });
        };
        
        const onPageSizeChange = (pageSize: number) => {
            pagination.current = 1;
            pagination.pageSize = pageSize;
            fetchData({ ...pagination });
        };

        // 初始加载数据
        fetchData();

        // 更新数据
        const updateData = () => {
            fetchData();
        };

        // 创建/编辑插件弹窗
        const visible = ref(false);
        const popData = ref({});
        
        const goEdit = (data: any) => {
            popData.value = data;
            visible.value = true;
        };
        
        const openPop = () => {
            popData.value = {};
            visible.value = true;
        };

        // 测试插件弹窗
        const testVisible = ref(false);
        const testScriptContent = ref("");
        
        const openTestPop = (data: any) => {
            testScriptContent.value = data.script_content;
            testVisible.value = true;
        };

        // 选择行
        const selectedKeys = ref([]);
        const rowSelection = reactive({
            type: "checkbox",
            showCheckedAll: true,
            onlyCurrent: false,
        });

        // 删除插件
        const goDelete = async (data: any) => {
            try {
                await deletePlugin(data.id);
                updateData();
                Message.success("删除成功");
            } catch (err) {
                Message.error("删除失败");
            }
        };

        // 批量删除
        const batchDelete = async () => {
            try {
                for (const id of selectedKeys.value) {
                    await deletePlugin(id);
                }
                updateData();
                Message.success("批量删除成功");
                selectedKeys.value = [];
            } catch (err) {
                Message.error("批量删除失败");
            }
        };

        // 批量启用
        const batchEnable = async () => {
            try {
                for (const id of selectedKeys.value) {
                    await togglePluginStatus({ id, is_enable: true });
                }
                updateData();
                Message.success("批量启用成功");
                selectedKeys.value = [];
            } catch (err) {
                Message.error("批量启用失败");
            }
        };

        // 批量禁用
        const batchDisable = async () => {
            try {
                for (const id of selectedKeys.value) {
                    await togglePluginStatus({ id, is_enable: false });
                }
                updateData();
                Message.success("批量禁用成功");
                selectedKeys.value = [];
            } catch (err) {
                Message.error("批量禁用失败");
            }
        };

        // 切换插件启用状态
        const handleToggleStatus = async (record: any, value: string | number | boolean) => {
            try {
                const isEnable = Boolean(value);
                await togglePluginStatus({ id: record.id, is_enable: isEnable });
                record.is_enable = isEnable;
                Message.success(isEnable ? "启用成功" : "禁用成功");
            } catch (err) {
                Message.error("操作失败");
                updateData();
            }
        };

        return {
            handleToggleStatus,
            batchEnable,
            batchDisable,
            batchDelete,
            goDelete,
            selectedKeys,
            rowSelection,
            openPop,
            popData,
            goEdit,
            updateData,
            visible,
            loading,
            search,
            reset,
            onPageChange,
            onPageSizeChange,
            renderData,
            pagination,
            formModel,
            testVisible,
            testScriptContent,
            openTestPop,
        };
    },
});
</script>

<style scoped lang="less">
.text-ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

:deep(.arco-table-th) {
    &:last-child {
        .arco-table-th-item-title {
            margin-left: 16px;
        }
    }
}
</style>

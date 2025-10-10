<template>
    <div class="container">
        <!-- 日志详情弹窗 -->
        <LogDetail
            v-model:visible="detailVisible"
            :log-data="selectedLog"
        ></LogDetail>

        <Breadcrumb :items="['插件', '执行日志']" />
        <a-card class="general-card" title="插件执行日志">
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
                                <a-form-item field="plugin_id" label="插件ID">
                                    <a-input-number
                                        v-model="formModel.plugin_id"
                                        placeholder="请输入插件ID"
                                        :min="1"
                                        style="width: 100%"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item field="env_id" label="环境ID">
                                    <a-input-number
                                        v-model="formModel.env_id"
                                        placeholder="请输入环境ID"
                                        :min="1"
                                        style="width: 100%"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item field="execution_status" label="执行状态">
                                    <a-select
                                        v-model="formModel.execution_status"
                                        placeholder="全部"
                                        allow-clear
                                    >
                                        <a-option value="success">成功</a-option>
                                        <a-option value="failed">失败</a-option>
                                        <a-option value="timeout">超时</a-option>
                                    </a-select>
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item field="start_time" label="开始时间">
                                    <a-date-picker
                                        v-model="formModel.start_time"
                                        style="width: 100%"
                                        show-time
                                        format="YYYY-MM-DD HH:mm:ss"
                                    />
                                </a-form-item>
                            </a-col>
                            <a-col :span="8">
                                <a-form-item field="end_time" label="结束时间">
                                    <a-date-picker
                                        v-model="formModel.end_time"
                                        style="width: 100%"
                                        show-time
                                        format="YYYY-MM-DD HH:mm:ss"
                                    />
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

            <!-- 数据表格 -->
            <a-table
                row-key="id"
                :loading="loading"
                :pagination="pagination"
                :data="renderData"
                :bordered="false"
                @pageChange="onPageChange"
                @pageSizeChange="onPageSizeChange"
            >
                <template #columns>
                    <a-table-column title="ID" data-index="id" :width="80" />
                    <a-table-column title="插件ID" data-index="plugin_id" :width="100" />
                    <a-table-column title="插件名称" data-index="plugin_name" :width="150" />
                    <a-table-column title="环境ID" data-index="env_id" :width="100" />
                    <a-table-column title="环境名称" data-index="env_name" :width="150" />
                    <a-table-column title="执行状态" data-index="execution_status" :width="120">
                        <template #cell="{ record }">
                            <a-tag v-if="record.execution_status === 'success'" color="green">成功</a-tag>
                            <a-tag v-else-if="record.execution_status === 'failed'" color="red">失败</a-tag>
                            <a-tag v-else-if="record.execution_status === 'timeout'" color="orange">超时</a-tag>
                            <span v-else>{{ record.execution_status }}</span>
                        </template>
                    </a-table-column>
                    <a-table-column title="执行时间(秒)" data-index="execution_time" :width="120" />
                    <a-table-column title="创建时间" data-index="created_at" :width="180" />
                    <a-table-column title="操作" data-index="operations" :width="120" fixed="right">
                        <template #cell="{ record }">
                            <a-button
                                type="text"
                                size="small"
                                @click="viewDetail(record)"
                            >
                                查看详情
                            </a-button>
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
    getPluginExecutionLogs,
    type PluginExecutionLogInfo,
    type PluginExecutionLogsParams,
} from "@/api/plugin";
import { Message } from "@arco-design/web-vue";
import LogDetail from "./components/LogDetail.vue";
import { dateToDateStr } from "@/utils/common";

// 生成表单模型
const generateFormModel = () => {
    return {
        plugin_id: undefined,
        env_id: undefined,
        execution_status: undefined,
        start_time: undefined,
        end_time: undefined,
    };
};

export default defineComponent({
    components: {
        LogDetail,
    },
    setup() {
        const { loading, setLoading } = useLoading(true);
        const renderData = ref<PluginExecutionLogInfo[]>([]);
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

        // 获取日志列表数据
        const fetchData = async (
            params: any = {
                current: pagination.current,
                pageSize: pagination.pageSize,
            }
        ) => {
            setLoading(true);
            try {
                const { data } = await getPluginExecutionLogs({
                    page: params.page || params.current,
                    page_size: params.pageSize,
                    plugin_id: formModel.value.plugin_id || undefined,
                    env_id: formModel.value.env_id || undefined,
                    execution_status: formModel.value.execution_status || undefined,
                    start_time: formModel.value.start_time || undefined,
                    end_time: formModel.value.end_time || undefined,
                });

                // 格式化数据
                renderData.value = data.list.map((item: any) => {
                    return {
                        ...item,
                        created_at: dateToDateStr(item.created_at),
                    };
                });
                pagination.total = data.total;
            } catch (err) {
                Message.error("获取日志列表失败");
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
            } as unknown as PluginExecutionLogsParams);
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

        // 查看详情
        const detailVisible = ref(false);
        const selectedLog = ref({});

        const viewDetail = (record: any) => {
            selectedLog.value = record;
            detailVisible.value = true;
        };

        return {
            loading,
            search,
            reset,
            onPageChange,
            onPageSizeChange,
            renderData,
            pagination,
            formModel,
            detailVisible,
            selectedLog,
            viewDetail,
        };
    },
});
</script>

<style scoped lang="less">
:deep(.arco-table-th) {
    &:last-child {
        .arco-table-th-item-title {
            margin-left: 16px;
        }
    }
}
</style>

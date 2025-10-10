<template>
    <div class="container">
        <Create
            v-model:visible="visible"
            :pop-data="popData"
            @updateData="updateData"
        ></Create>
        <Breadcrumb :items="['面板', '查询面板']" />
        <a-card class="general-card" title="列表">
            <a-divider style="margin-top: 0" />
            <a-row style="margin-bottom: 16px">
                <a-col :span="16">
                    <a-space>
                        <a-button type="primary" @click="openPop">
                            <!-- <template #icon>
                                <icon-plus />
                            </template> -->
                            新建面板
                        </a-button>
                    </a-space>
                    <a-space>
                        <a-popconfirm content="是否确认删除?" @ok="batchDelete">
                            <a-button
                                type="primary"
                                status="danger"
                                :disabled="selectedKeys.length === 0"
                                style="margin-left: 8px"
                            >
                                <!-- <template #icon>
                                    <icon-plus />
                                </template> -->
                                批量删除
                            </a-button>
                        </a-popconfirm>
                    </a-space>
                    <a-space>
                        <a-button
                            type="primary"
                            status="success"
                            :disabled="selectedKeys.length === 0"
                            style="margin-left: 8px"
                            @click="batchEnable"
                        >
                            批量启用
                        </a-button>
                    </a-space>
                    <a-space>
                        <a-button
                            type="primary"
                            :disabled="selectedKeys.length === 0"
                            style="margin-left: 8px"
                            @click="batchDisable"
                        >
                            批量禁用
                        </a-button>
                    </a-space>
                    <a-space>
                        <a-button
                            type="primary"
                            style="margin-left: 8px"
                            @click="refreshTokenFuc"
                        >
                            刷新TOKEN
                        </a-button>
                    </a-space>
                </a-col>
                <!-- <a-col :span="8" style="text-align: right">
                    <a-button>
                        <template #icon>
                            <icon-download />
                        </template>
                        下载
                    </a-button>
                </a-col> -->
            </a-row>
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
                    <a-table-column title="ID" data-index="id" />
                    <a-table-column title="名称" data-index="name" />
                    <a-table-column title="链接地址" data-index="url" />
                    <a-table-column
                        title="Client_ID"
                        data-index="client_id_str"
                    />
                    <a-table-column
                        title="Client_Secret"
                        data-index="client_secret_str"
                    />

                    <a-table-column title="创建时间" data-index="created_at" />
                    <a-table-column title="是否启用" data-index="is_enable">
                        <template #cell="{ record }">
                            <a-switch
                                :model-value="record.is_enable"
                                @change="(value: boolean) => handleToggleStatus(record, value)"
                            />
                        </template>
                    </a-table-column>
                    <a-table-column title="操作" data-index="operations">
                        <template #cell="{ record }">
                            <a-button
                                type="text"
                                size="small"
                                @click="goEdit(record)"
                            >
                                编辑
                            </a-button>
                            <!-- 删除 -->

                            <a-popconfirm
                                content="是否确认删除?"
                                @ok="goDelete(record)"
                            >
                                <a-button
                                    status="danger"
                                    type="text"
                                    size="small"
                                    style="margin-left: 8px"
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
    getPanelList,
    batchDeletePanel,
    batchTogglePanelStatus,
    togglePanelStatus,
    refreshPanelToken,
    PanelInfo,
} from "@/api/panel";
import { dateToDateStr } from "@/utils/common";
import pictureIcon from "@/assets/icons/picture.svg?url";
import horizontalVideoIcon from "@/assets/icons/video-horizontal.svg?url";
import verticalVideoIcon from "@/assets/icons/video-vertical.svg?url";
import { Message } from "@arco-design/web-vue";
import Create from "./components/Create.vue";

const generateFormModel = () => {
    return {
        number: "",
        name: "",
        contentType: "",
        filterType: "",
        createdTime: [],
        status: "",
    };
};

// 截取字符串，如果长度超过6，则替换中间为***，否则如果长度小于6，则替换最后4位为***
const cutString = (str: string) => {
    if (str.length > 6) {
        return str.slice(0, 2) + "***" + str.slice(str.length - 2);
    } else {
        return str.slice(0, str.length - 4) + "***";
    }
};

export default defineComponent({
    components: {
        Create,
    },
    setup() {
        const { loading, setLoading } = useLoading(true);
        // 表格数据列表
        const renderData = ref<PanelInfo[]>([]);
        const formModel = ref(generateFormModel());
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

        const fetchData = async (
            params: any = {
                current: pagination.current,
                pageSize: pagination.pageSize,
            }
        ) => {
            setLoading(true);
            try {
                // 调用面板列表API
                const { data } = await getPanelList({
                    page: params.page || params.current,
                    page_size: params.pageSize || params.pageSize,
                });
                // 映射响应数据到表格数据结构
                renderData.value = data.list.map((item: any) => {
                    return {
                        ...item,
                        created_at: dateToDateStr(item.created_at),
                        client_id_str: cutString(item.client_id),
                        client_secret_str: cutString(item.client_secret),
                    };
                });
                pagination.total = data.total;
            } catch (err) {
                // you can report use errorHandler or other
            } finally {
                setLoading(false);
            }
        };

        const search = () => {
            fetchData({
                ...basePagination,
                ...formModel.value,
            });
        };
        const onPageChange = (current: number) => {
            pagination.current = current;
            fetchData({ ...pagination });
        };
        const onPageSizeChange = (pageSize: number) => {
            pagination.current = 1;
            pagination.pageSize = pageSize;
            fetchData({ ...pagination });
        };
        fetchData();
        const reset = () => {
            formModel.value = generateFormModel();
        };
        const updateData = () => {
            fetchData();
        };

        const visible = ref(false);
        const popData = ref({});
        // 编辑面板
        const goEdit = (data: any) => {
            popData.value = data;
            visible.value = true;
        };
        const openPop = () => {
            popData.value = {};
            visible.value = true;
        };

        const selectedKeys = ref([]);

        const rowSelection = reactive({
            type: "checkbox",
            showCheckedAll: true,
            onlyCurrent: false,
        });
        // 删除单个面板
        const goDelete = async (data: any) => {
            try {
                await batchDeletePanel([data.id]);
                updateData();
                Message.success("删除成功");
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        // 批量删除
        const batchDelete = async () => {
            try {
                await batchDeletePanel(selectedKeys.value as number[]);
                updateData();
                Message.success("批量删除成功");
                selectedKeys.value = [];
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        // 批量启用
        const batchEnable = async () => {
            try {
                await batchTogglePanelStatus(selectedKeys.value as number[], true);
                updateData();
                Message.success("批量启用成功");
                selectedKeys.value = [];
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        // 批量禁用
        const batchDisable = async () => {
            try {
                await batchTogglePanelStatus(selectedKeys.value as number[], false);
                updateData();
                Message.success("批量禁用成功");
                selectedKeys.value = [];
            } catch (err) {
                // you can report use errorHandler or other
            }
        };

        // 刷新token（批量刷新所有选中的面板）
        const refreshTokenFuc = async () => {
            try {
                // 如果没有选中任何面板，则提示用户
                if (selectedKeys.value.length === 0) {
                    Message.warning('请先选择需要刷新Token的面板');
                    return;
                }
                // 批量刷新选中面板的Token
                const promises = selectedKeys.value.map((id: any) => 
                    refreshPanelToken({ id })
                );
                await Promise.all(promises);
                Message.success('批量刷新Token成功');
                selectedKeys.value = [];
                updateData();
            } catch (err) {
                Message.error('刷新Token失败');
            }
        };

        // 切换面板启用状态
        const handleToggleStatus = async (record: any, value: string | number | boolean) => {
            try {
                // 将 value 转换为 boolean 类型
                const isEnable = Boolean(value);
                await togglePanelStatus({ id: record.id, is_enable: isEnable });
                // 更新本地数据
                record.is_enable = isEnable;
                Message.success(isEnable ? "启用成功" : "禁用成功");
            } catch (err) {
                // 如果失败，刷新数据以恢复原状态
                updateData();
            }
        };
        return {
            handleToggleStatus,
            refreshTokenFuc,
            onPageSizeChange,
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
            onPageChange,
            renderData,
            pagination,
            formModel,
            reset,
            pictureIcon,
            horizontalVideoIcon,
            verticalVideoIcon,
        };
    },
});
</script>

<style scoped lang="less">
:deep(.arco-avatar) {
    vertical-align: text-bottom;
    background-color: unset;
    cursor: default;
    user-select: none;

    .arco-avatar-image {
        overflow: revert;
    }
}

:deep(.arco-table-th) {
    &:last-child {
        .arco-table-th-item-title {
            margin-left: 16px;
        }
    }
}
</style>

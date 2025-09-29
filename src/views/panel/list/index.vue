<!--
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-05-11 16:59:39
-->
<!--
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-26 16:38:08
-->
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
                    <a-table-column title="ID" data-index="ID" />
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

                    <a-table-column title="创建时间" data-index="CreatedAt" />
                    <a-table-column title="是否启用" data-index="is_enable">
                        <template #cell="{ record }">
                            <a-tag color="#168cff" v-if="record.is_enable"
                                >已启用</a-tag
                            >
                            <a-tag color="#f53f3f" v-else>已禁用</a-tag>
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
    queryVariableList,
    PolicyRecord,
    PolicyParams,
    deleteVariable,
    batchOperation,
    refreshToken,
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
        const renderData = ref<PolicyRecord[]>([]);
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
                const { data } = await queryVariableList({
                    page: params.page || params.current,
                    size: params.pageSize || params.pageSize,
                });
                renderData.value = data.data.map((item: any) => {
                    return {
                        id: item.ID,
                        ...item,
                        CreatedAt: dateToDateStr(item.CreatedAt),
                        client_id_str: cutString(item.client_id),
                        client_secret_str: cutString(item.client_secret),
                    };
                });
                pagination.total = data.totals;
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
            } as unknown as PolicyParams);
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
        // 删除
        const goDelete = async (data: any) => {
            try {
                await deleteVariable({
                    ids: [data.id],
                });
                updateData();
                Message.success("删除成功");
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        // 批量删除
        const batchDelete = async () => {
            try {
                await deleteVariable({
                    ids: selectedKeys.value,
                });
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
                await batchOperation({
                    ids: selectedKeys.value,
                    is_enable: true,
                });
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
                await batchOperation({
                    ids: selectedKeys.value,
                    is_enable: false,
                });
                updateData();
                Message.success("批量禁用成功");
                selectedKeys.value = [];
            } catch (err) {
                // you can report use errorHandler or other
            }
        };

        // 刷新token
        const refreshTokenFuc = async (data: any) => {
            try {
                const data = await refreshToken();
                Message.success(data.data);
            } catch (err) {
                // you can report use errorHandler or other
            }
        };
        return {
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

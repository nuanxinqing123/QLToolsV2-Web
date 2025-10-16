<template>
  <div id="BodyCon">
    <div class="box" style="margin-top: 35px;">
      <div>
        <p style="padding-bottom: 10px">数据提交 &ensp;&ensp; {{this.keyInfo}}</p>
        <hr>
        <div id="envSelect">
          <div style="width: 100%">
            <div style="margin-top: 8px">
              数据名：
              <a-select :style="{width:'320px'}" placeholder="Please select ..."
                        :loading="selectLoading" @change="changeSelect">
                <a-option v-for="(item, index) in initialData" :key="item.name" :value="index">
                  {{ item.remarks ? item.remarks : item.name }}
                </a-option>
              </a-select>
            </div><br>
            <div style="margin-top: 8px; font-size: 16px">
              剩余位置：<span id="num">{{ this.remainder }}</span>
            </div>
          </div>
        </div>
        <div id="tips" v-show="tips.is_show">
          <a-alert :type="tips.show_level" closable>
            <template #title>
              {{tips.show_title}}
            </template>
            <div class="notice" id="notice"></div>
          </a-alert>
        </div>
        <div class="envInput">
        <a-form :model="addData">
          <div>
            <a-textarea type="text" placeholder="数据值" :disabled="nextDisabled"
              v-model="addData.value" auto-size allow-clear/>
            </div>
            <span v-show="isKey">
              <br>
              <a-input type="text" placeholder="卡密" :disabled="nextDisabled"
                v-model="addData.key" />
            </span>
            <div>
              <br>
              <a-input type="text" placeholder="备注（可空）" :disabled="nextDisabled"
                v-model="addData.remark" />
            </div>
            <div style="text-align: center; padding-top: 20px;">
              <a-button type="primary" style="width: 200px;" :disabled="nextDisabled || !addData.value.trim()" @click="handleSubmit">提&ensp;&ensp;交</a-button>
            </div>
        </a-form>
      </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getOnlineServices, submitVariable, checkCDK } from '@/api/service';
import { Message } from '@arco-design/web-vue';
export default {
  name: "HomePage",
  data() {
    return {
      selectLoading: true,
      nextDisabled: true,
      initialData: [],
      remainder: 0,
      isKey: false,
      keyInfo: "",
      tips: {
        is_show: false,
        level: "info",
        show_level: "success",
        show_title: "Tips",
        content: ""
      },
      addData: {
        name: 0,
        value: "",
        remark: "",
        key: ""
      }
    }
  },
  methods: {
    // 获取信息
    async getInitialData() {
      try {
        const { data } = await getOnlineServices()
        this.initialData = data.list || []
      } catch (error) {
        Message.error('获取服务列表失败')
      }
      // 缓存中获取 KEY
      this.addData.key = localStorage.getItem('cd-key');

      this.selectLoading = false
      this.nextDisabled = false
    },
    // 选项变更
    changeSelect(sn) {
      const selectedItem = this.initialData[sn]
      this.addData.name = sn  // 使用索引作为数据标识
      this.remainder = selectedItem["available_slots"] || selectedItem["remainder"] || 0
      this.tips.is_show = selectedItem["is_prompt"]
      this.tips.level = selectedItem["prompt_level"]
      this.tips.content = selectedItem["prompt_content"]
      this.isKey = selectedItem["enable_key"]

      // 设置展示 Tips Level
      if (this.tips.level === "info") {
        this.tips.show_level = "success"
        this.tips.show_title = "Tips"
      } else if (this.tips.level === "warn") {
        this.tips.show_level = "warning"
        this.tips.show_title = "Waring"
      } else {
        this.tips.show_level = "error"
        this.tips.show_title = "Error"
      }

      document.getElementById("notice").innerHTML = this.tips.content
    },
    // 提交数据
    async handleSubmit() {
      this.nextDisabled = true
      try {
        const selectedItem = this.initialData[this.addData.name]
        const submitData = {
          env_id: selectedItem?.id || selectedItem?.ID || this.addData.name,
          value: this.addData.value,
          key: this.addData.key,
          remarks: this.addData.remark
        }
        const { data } = await submitVariable(submitData)
        // 判断返回code，只有code == 20000时才继续执行
        if (data.success === true) {
          Message.success(data.message || '提交成功')
          // 设置卡密
          if (this.addData.key) {
            localStorage.setItem('cd-key', this.addData.key)
          }
          setTimeout(() => {
            // 清空数据值字段
            this.addData.value = ''
          }, 1000)
        } else {
          Message.warning(data.message || '提交失败')
        }
      } catch (error) {
        Message.warning(error.message || '提交失败')
      }
      this.nextDisabled = false
    },
    // 获取卡密信息
    async getKeyInfo() {
      let key = localStorage.getItem('cd-key');
      if (!(key === null || key === "")) {
        try {
          // KEY存在，获取KEY信息
          const { data } = await checkCDK({ key })
          if (data.valid) {
            this.keyInfo = "卡密剩余次数:" + data.remaining_uses
          } else {
            Message.warning(data.message || '卡密无效')
          }
        } catch (error) {
          Message.warning(error.message || '卡密检查失败')
        }
      }
    }
  },
  mounted() {
    this.getInitialData()
    this.getKeyInfo()
  }
}
</script>

<style scoped>
	.box {
		margin: 0 auto;
		width: 61.8%;
		padding: 30px;
		background: rgba(250, 249, 249, .8);
		box-sizing: border-box;
		box-shadow: 0 15px 25px rgb(60 64 67 / 25%);
		border-radius: 15px;
	}

	@media screen and (max-width:912px) {
		.box {
			width: 80%;
		}
	}

	@media screen and (max-width:540px) {
		.box {
			width: 500px;
		}
	}

	@media screen and (max-width:420px) {
		.box {
			width: 360px;
		}
	}

	@media screen and (max-width:375px) {
		.box {
			width: 330px;
		}
	}

	@media screen and (max-width:280px) {
		.box {
			width: 255px;
		}
	}

	.envInput {
		width: 70%;
		text-align: center;
		margin: 20px auto 0;
	}

  #tips {
    width: 90%;
    text-align: center;
    margin: 20px auto 0;
  }

	#envSelect {
		text-align: center;
		margin: 20px auto 0;
	}
</style>

const Main = {

    tasks: [],

    init: function () {
        this.cacheSelectors()
        this.SetStoraged()
        this.BuildTasks()
        this.bindEvents()
    },

    cacheSelectors: function () {
        this.$checkButtons = document.querySelectorAll('.check')
        this.$inputTask = document.querySelector('#inputtask')
        this.$list = document.querySelector('#list')
        this.$removeButtons = document.querySelectorAll('.remove')
    },

    bindEvents: function () {

        const self = this

        this.$checkButtons.forEach(function (button) {
            button.onclick = self.Events.checkButton_click
        })

        this.$removeButtons.forEach(function (button) {
            button.onclick = self.Events.removeButton_click.bind(self)
        })

        self.$inputTask.onkeypress =
            self.Events.inputTask_keypress.bind(self)
    },

    SetStoraged: function () {

        const tasks = localStorage.getItem('tasks')

        this.tasks = JSON.parse(tasks) || []

    },

    SaveTasks: function () {

        localStorage.setItem(
            'tasks',
            JSON.stringify(this.tasks)
        )

    },

    BuildTasks: function () {

        let html = ''

        this.tasks.forEach(item => {

            html += `
            <li>
                <div class="check"></div>
                <label class="task">${item.task}</label>
                <button
                    class="remove"
                    data-task="${item.task}">
                </button>
            </li>
            `

        })

        this.$list.innerHTML = html

        this.cacheSelectors()
        this.bindEvents()

    },

    Events: {

        checkButton_click: function (e) {

            const li = e.target.parentElement

            li.classList.toggle('done')

        },

        inputTask_keypress: function (e) {

            const value = e.target.value.trim()
            const key = e.key

            if (key === 'Enter' && value !== '') {

                this.tasks.unshift({
                    task: value
                })

                this.SaveTasks()

                this.BuildTasks()

                e.target.value = ''

            }

        },

        removeButton_click: function (e) {

            const value = e.target.dataset.task

            this.tasks = this.tasks.filter(function (item) {
                return item.task !== value
            })

            this.SaveTasks()

            this.BuildTasks()

        }

    }

}

Main.init()





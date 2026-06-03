// 当文档加载完成时初始化
document.addEventListener('DOMContentLoaded', () => {
    // 渲染页面上的所有 Lucide 图标
    lucide.createIcons();

    const input = document.getElementById('account-input');
    const button = document.getElementById('start-button');

    // 监听输入，决定是否禁用按钮
    input.addEventListener('input', (e) => {
        button.disabled = !e.target.value;
    });

    // 处理按钮点击
    button.addEventListener('click', () => {
        const val = input.value.trim();

        if (val === 'lsw_200555') {
            // ID正确，跳转
            window.location.href = 'https://www.google.com';
        } else {
            // ID错误，触发震动动画
            button.classList.add('shake');
            // 动画结束后移除类，以便下次点击再次触发
            setTimeout(() => {
                button.classList.remove('shake');
            }, 500);
        }
    });
});

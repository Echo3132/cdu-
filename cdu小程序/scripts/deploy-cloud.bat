@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

REM ============================================================
REM  成都大学互动小程序 - 云函数一键部署
REM  用法：双击运行，或命令行执行 deploy-cloud.bat [环境ID]
REM
REM  前置条件：
REM    1. 微信开发者工具已打开并扫码登录
REM    2. 已在「云开发」面板开通环境
REM ============================================================

set "CLI=D:\小程序\微信web开发者工具\cli.bat"
set "PROJECT=%~dp0.."
set "FUNCS=getOpenId initDB postAction"

echo.
echo ============================================
echo   成都大学小程序 - 云函数部署
echo ============================================
echo.

if not exist "%CLI%" (
    echo [错误] 找不到微信开发者工具 CLI:
    echo        %CLI%
    echo.
    echo 请修改本脚本第 12 行的 CLI 路径为你的实际安装位置。
    pause
    exit /b 1
)

REM ---------- 第 1 步：确定环境 ID ----------
set "ENVID=%~1"

if "%ENVID%"=="" (
    echo [1/3] 正在读取云开发环境列表...
    echo.
    call "%CLI%" cloud env list --project "%PROJECT%"
    echo.
    set /p ENVID="请从上面复制环境 ID 并粘贴到这里，然后回车: "
)

if "%ENVID%"=="" (
    echo [错误] 未提供环境 ID，退出。
    pause
    exit /b 1
)

echo.
echo 使用环境 ID: %ENVID%
echo.

REM ---------- 第 2 步：部署云函数 ----------
echo [2/3] 正在部署云函数 (云端安装依赖，约 1-3 分钟)...
echo       函数列表: %FUNCS%
echo.

call "%CLI%" cloud functions deploy --env %ENVID% --names %FUNCS% --remote-npm-install --project "%PROJECT%"

if errorlevel 1 (
    echo.
    echo [失败] 云函数部署未成功，请检查上面的报错信息。
    echo.
    echo 常见原因：
    echo   - 开发者工具未登录，请扫码登录后重试
    echo   - 环境 ID 填错
    echo   - 网络问题，稍后重试
    pause
    exit /b 1
)

REM ---------- 第 3 步：验证 ----------
echo.
echo [3/3] 正在验证部署结果...
echo.
call "%CLI%" cloud functions list --env %ENVID% --project "%PROJECT%"

echo.
echo ============================================
echo   部署完成
echo ============================================
echo.
echo 下一步：在开发者工具中右键 initDB 云函数
echo         选择「云端测试」，参数填 {} 并调用一次，
echo         用于创建数据库集合和示例数据。
echo.
pause

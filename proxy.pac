
function FindProxyForURL(url, host) {
    var PROXY = "PROXY 192.168.50.2:6317; DIRECT";
    if (isPlainHostName(host) || shExpMatch(host, "*.local") || isInNet(dnsResolve(host), "10.0.0.0", "255.0.0.0") || isInNet(dnsResolve(host), "172.16.0.0", "255.240.0.0") || isInNet(dnsResolve(host), "192.168.0.0", "255.255.0.0")) {
        return "DIRECT";
    }
    var directSites = {"*.bilibili.com":true,"*.hdslb.com":true,"*.weibo.com":true,"*.pinduoduo.com":true,"*.yangkeduo.com":true,"*.taobao.com":true,"*.tmall.com":true,"*.alipay.com":true,"*.quark.cn":true,"*.189.cn":true,"*.163.com":true,"*.weixin.qq.com":true,"*.qq.com":true,"*.douyin.com":true,"*.xiaohongshu.com":true,"*.meituan.com":true,"*.dianping.com":true,"*.jd.com":true,"*.12306.cn":true,"*.ctrip.com":true,"*.iqiyi.com":true,"*.tencent.com":true,"*.aliyun.com":true};
    for(var domain in directSites){if(shExpMatch(host,domain))return"DIRECT";}
    return PROXY;
}
# Network protocols, sans I/O

This page is to provide a single location for people to reference when
looking for network protocol implementations written in Python that
perform **no** I/O (this means libraries that operate directly on
text or bytes; this excludes libraries that just abstract out I/O).

## Why?

In a word: _reusability_.
By implementing network protocols without any I/O and instead
operating on bytes or text alone, libraries allow for reuse by other
code regardless of their I/O decisions.
In other words by leaving I/O out of the picture a network protocol
library allows itself to be used by both synchronous and asynchronous
I/O code.
And by not simply abstracting out the I/O it allows users of the
library to drive the network interactions themselves, not the network
protocol library itself; not forcing I/O code to have to conform to a
certain API provides the greatest flexibility for users of such
low-level details such as network protocols.
Working towards this unbinding of network protocols from I/O is very
important as the Python community migrates from synchronous I/O code
to using `async`/`await` for asynchronous I/O.

[Cory Benfield’s PyCon US 2016
talk](https://www.youtube.com/watch?v=7cC3_jGwl_U)
provides a nice overview as to why designing protocol implementations
this way is important and the best way to do so going forward for the
Python community.

## More Detail

For more detail, see the following documents:

- [Writing I/O-Free (Sans-I/O) Protocol
  Implementations](https://sans-io.readthedocs.io/how-to-sans-io.html)
  - [What Is An I/O-Free Protocol
    Implementation?](https://sans-io.readthedocs.io/how-to-sans-io.html#what-is-an-i-o-free-protocol-implementation)
  - [Why Write I/O-Free Protocol
    Implementations?](https://sans-io.readthedocs.io/how-to-sans-io.html#why-write-i-o-free-protocol-implementations)
  - [How To Write I/O-Free Protocol
    Implementations](https://sans-io.readthedocs.io/how-to-sans-io.html#how-to-write-i-o-free-protocol-implementations)
  - [Integrating With
    I/O](https://sans-io.readthedocs.io/how-to-sans-io.html#integrating-with-i-o)
  - [Acknowledgements](https://sans-io.readthedocs.io/how-to-sans-io.html#acknowledgements)

## Implementations

| Protocol                                                                                                                                | Project                                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [FastCGI](https://htmlpreview.github.io/?https://github.com/FastCGI-Archives/FastCGI.com/blob/master/docs/FastCGI%20Specification.html) | [fcgiproto](https://github.com/agronholm/fcgiproto)                                        |
| [HTTP/2](https://http2.github.io/)                                                                                                      | [hyper-h2](https://github.com/python-hyper/hyper-h2)                                       |
| [HTTP/1.1](https://tools.ietf.org/html/rfc7230)                                                                                         | [h11](https://github.com/python-hyper/h11)                                                 |
| [IRC](https://tools.ietf.org/html/rfc2812)                                                                                              | [ircproto](https://github.com/agronholm/ircproto)                                          |
| [OAuth 1.0](https://tools.ietf.org/html/rfc5849) & [OAuth 2.0](https://tools.ietf.org/html/rfc6749)                                     | [oauthlib](https://github.com/idan/oauthlib)                                               |
| [WebSocket](http://tools.ietf.org/html/rfc6455)                                                                                         | [wsproto](https://github.com/python-hyper/wsproto)                                         |
| [SOCKSv5](https://tools.ietf.org/html/rfc1928)                                                                                          | [socks5](https://github.com/mike820324/socks5)                                             |
| [SOCKSv4](https://ftp.icm.edu.pl/packages/socks/socks4/SOCKS4.protocol) & [SOCKSv5](https://tools.ietf.org/html/rfc1928)                | [siosocks](https://github.com/pohmelie/siosocks)                                           |
| [RFC 2217 (Serial over IP)](https://tools.ietf.org/html/rfc2217)                                                                        | [pyserial](https://pythonhosted.org/pyserial/pyserial_api.html#serial.rfc2217.PortManager) |
| [EPICS Channel Access](https://epics.anl.gov/base/R3-16/0-docs/CAproto/index.html)                                                      | [caproto](https://nsls-ii.github.io/caproto)                                               |
| [FIX 4.0 - 5.0](https://www.fixtrading.org/standards/fix-5-0-sp-2/)                                                                     | [simplefix](https://github.com/da4089/simplefix)                                           |
| [QUIC & HTTP/3](https://quicwg.org/)                                                                                                    | [aioquic](https://github.com/aiortc/aioquic)                                               |
| [Language Server Protocol](https://microsoft.github.io/language-server-protocol/)                                                       | [lsp](https://github.com/WindSoilder/lsp)                                                  |
| [SMTP](https://tools.ietf.org/html/rfc5321)                                                                                             | [smtpproto](https://github.com/agronholm/smtpproto)                                        |
| [MQTTv5](https://mqtt.org/)                                                                                                             | [mqtt5](https://github.com/empicano/mqtt5)                                                 |
| [D-Bus](https://www.freedesktop.org/wiki/Software/dbus/)                                                                                | [jeepney](https://gitlab.com/takluyver/jeepney/)                                           |
| [Thorlabs APT](https://www.thorlabs.com/newgrouppage9.cfm?objectgroup_id=9019)                                                          | [thorlabs-apt-protocol](https://gitlab.com/yaq/thorlabs-apt-protocol)                      |
| [Matrix](https://matrix.org/)                                                                                                           | [matrix-nio](https://github.com/poljar/matrix-nio)                                         |
| [SSL/TLS](https://tlswg.org/)                                                                                                           | [cpython](https://docs.python.org/3/library/ssl.html#memory-bio-support)                   |
| [multipart/form-data](https://www.rfc-editor.org/rfc/rfc7578)                                                                           | [multipart](https://github.com/defnull/multipart)                                          |

## Libraries

There are also some libraries that help to implement network protocols without
performing any I/O:

> - [ohneio](https://github.com/acatton/ohneio) (network protocol parsing;
>   [Getting
>   started](https://ohneio.readthedocs.io/en/latest/getting_started.html#getting-started))
>
> - [gidgethub](https://gidgethub.readthedocs.io/) (GitHub API)

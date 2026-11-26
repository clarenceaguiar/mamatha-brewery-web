using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace MamathaMetricsApi.Controllers
{
    //[Authorize(Roles = "Admin")]
    [ApiController]
    [Route("api/[controller]")]
    public class ClienteController : ControllerBase
    {
        private readonly ClienteService _clienteService;

        public ClienteController(ClienteService clienteService) =>
            _clienteService = clienteService;

        [Authorize(Roles = "Vendas, Admin, Operacao")]
        [HttpGet]
        public async Task<List<ClienteDto>> Get() =>
            await _clienteService.GetAsync();
        [Authorize(Roles = "Vendas, Admin, Operacao")]
        [HttpGet("{id:length(24)}")]
        public async Task<ActionResult<ClienteDto>> Get(string id)
        {
            var cliente = await _clienteService.GetAsync(id);

            if (cliente is null)
            {
                return NotFound();
            }

            return cliente;
        }
        [Authorize(Roles = "Vendas, Admin")]
        [HttpPost]
        public async Task<IActionResult> Post(ClienteDto newCliente)
        {
            newCliente.DataRegistro = DateTime.UtcNow;
            await _clienteService.CreateAsync(newCliente);

            return CreatedAtAction(nameof(Get), new { id = newCliente.Id }, newCliente);
        }
        [Authorize(Roles = "Vendas, Admin")]
        [HttpPut("{id:length(24)}")]
        public async Task<IActionResult> Update(string id, ClienteDto updatedCliente)
        {
            var cliente = await _clienteService.GetAsync(id);
            if (cliente == null)
                return NotFound();
            updatedCliente.Id = cliente.Id;
            await _clienteService.UpdateAsync(id, updatedCliente);
            return NoContent();
        }
        [Authorize(Roles = "Vendas, Admin")]
        [HttpDelete("{id:length(24)}")]
        public async Task<IActionResult> Delete(string id)
        {
            var cliente = await _clienteService.GetAsync(id);
            if (cliente == null)
                return NotFound();
            await _clienteService.RemoveAsync(id);
            return NoContent();
        }

    }
}
